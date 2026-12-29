// Runs the user's program in its own process with resource limits.
//
//   runner <report.json> <wallMs> <cpuMs> <memoryMb> <isolate 0|1> <program>
//
// stdin, stdout and stderr are passed through. A limit of 0 is not applied.
// Windows: Job Object (memory, CPU time, single process) + low integrity level (no write access to user files).
// Linux:   setrlimit, and the program dies with its parent.
#include <cstdio>
#include <cstdlib>
#include <string>

struct Report { long long exitCode = 0; int signal = 0; long long wallMs = 0, cpuMs = 0, memKb = 0; const char* killed = ""; const char* error = ""; };

static void write(const char* path, const Report& r) {
    if (FILE* f = std::fopen(path, "w")) {
        std::fprintf(f, "{\"exit\":%lld,\"signal\":%d,\"wallMs\":%lld,\"cpuMs\":%lld,\"memKb\":%lld,\"killed\":\"%s\",\"error\":\"%s\"}",
                     r.exitCode, r.signal, r.wallMs, r.cpuMs, r.memKb, r.killed, r.error);
        std::fclose(f);
    }
}

#ifdef _WIN32
#define WIN32_LEAN_AND_MEAN
#ifndef _WIN32_WINNT
#define _WIN32_WINNT 0x0A00
#endif
#include <windows.h>
#include <sddl.h>
#include <aclapi.h>

static HANDLE lowToken() {
    HANDLE self = nullptr, low = nullptr;
    if (!OpenProcessToken(GetCurrentProcess(), TOKEN_DUPLICATE | TOKEN_ADJUST_DEFAULT | TOKEN_QUERY | TOKEN_ASSIGN_PRIMARY, &self)) return nullptr;
    if (CreateRestrictedToken(self, DISABLE_MAX_PRIVILEGE, 0, nullptr, 0, nullptr, 0, nullptr, &low)) {
        PSID sid = nullptr;
        if (ConvertStringSidToSidA("S-1-16-4096", &sid)) {
            TOKEN_MANDATORY_LABEL label{};
            label.Label.Attributes = SE_GROUP_INTEGRITY;
            label.Label.Sid = sid;
            if (!SetTokenInformation(low, TokenIntegrityLevel, &label, sizeof(label) + GetLengthSid(sid))) { CloseHandle(low); low = nullptr; }
            LocalFree(sid);
        } else { CloseHandle(low); low = nullptr; }
    }
    CloseHandle(self);
    return low;
}

// Marks the working folder as low integrity, so the program can still write files there (needed for file handling exercises).
static void allowWorkDir() {
    char cwd[MAX_PATH];
    if (!GetCurrentDirectoryA(MAX_PATH, cwd)) return;
    PSECURITY_DESCRIPTOR sd = nullptr; PACL sacl = nullptr; BOOL present = FALSE, def = FALSE;
    if (!ConvertStringSecurityDescriptorToSecurityDescriptorA("S:(ML;OICI;NW;;;LW)", SDDL_REVISION_1, &sd, nullptr)) return;
    if (GetSecurityDescriptorSacl(sd, &present, &sacl, &def) && present)
        SetNamedSecurityInfoA(cwd, SE_FILE_OBJECT, LABEL_SECURITY_INFORMATION, nullptr, nullptr, nullptr, sacl);
    LocalFree(sd);
}

int main(int argc, char** argv) {
    if (argc < 7) return 2;
    const DWORD wall = std::strtoul(argv[2], nullptr, 10);
    const long long cpu = std::atoll(argv[3]), mem = std::atoll(argv[4]);
    const bool isolate = argv[5][0] == '1';
    Report r;
    SetErrorMode(SEM_FAILCRITICALERRORS | SEM_NOGPFAULTERRORBOX | SEM_NOOPENFILEERRORBOX);

    HANDLE job = CreateJobObjectA(nullptr, nullptr);
    JOBOBJECT_EXTENDED_LIMIT_INFORMATION lim{};
    lim.BasicLimitInformation.LimitFlags = JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE | JOB_OBJECT_LIMIT_DIE_ON_UNHANDLED_EXCEPTION | JOB_OBJECT_LIMIT_ACTIVE_PROCESS;
    lim.BasicLimitInformation.ActiveProcessLimit = 1;
    if (mem) { lim.BasicLimitInformation.LimitFlags |= JOB_OBJECT_LIMIT_PROCESS_MEMORY; lim.ProcessMemoryLimit = (SIZE_T)mem << 20; }
    if (cpu) { lim.BasicLimitInformation.LimitFlags |= JOB_OBJECT_LIMIT_PROCESS_TIME; lim.BasicLimitInformation.PerProcessUserTimeLimit.QuadPart = (cpu + 200) * 10000; }
    SetInformationJobObject(job, JobObjectExtendedLimitInformation, &lim, sizeof lim);
    JOBOBJECT_BASIC_UI_RESTRICTIONS ui{};
    ui.UIRestrictionsClass = JOB_OBJECT_UILIMIT_DESKTOP | JOB_OBJECT_UILIMIT_EXITWINDOWS | JOB_OBJECT_UILIMIT_GLOBALATOMS | JOB_OBJECT_UILIMIT_HANDLES |
                             JOB_OBJECT_UILIMIT_READCLIPBOARD | JOB_OBJECT_UILIMIT_WRITECLIPBOARD | JOB_OBJECT_UILIMIT_SYSTEMPARAMETERS | JOB_OBJECT_UILIMIT_DISPLAYSETTINGS;
    SetInformationJobObject(job, JobObjectBasicUIRestrictions, &ui, sizeof ui);

    STARTUPINFOA si{}; si.cb = sizeof si; si.dwFlags = STARTF_USESTDHANDLES;
    si.hStdInput = GetStdHandle(STD_INPUT_HANDLE); si.hStdOutput = GetStdHandle(STD_OUTPUT_HANDLE); si.hStdError = GetStdHandle(STD_ERROR_HANDLE);
    for (HANDLE h : { si.hStdInput, si.hStdOutput, si.hStdError }) SetHandleInformation(h, HANDLE_FLAG_INHERIT, HANDLE_FLAG_INHERIT);
    PROCESS_INFORMATION pi{};
    std::string cmd = std::string("\"") + argv[6] + "\"";
    // No console: I/O goes through pipes anyway, and an extra conhost process could hit the single process limit.
    const DWORD flags = CREATE_SUSPENDED | DETACHED_PROCESS;
    BOOL ok = FALSE;
    if (isolate) {
        allowWorkDir();
        if (HANDLE t = lowToken()) { ok = CreateProcessAsUserA(t, argv[6], cmd.data(), nullptr, nullptr, TRUE, flags, nullptr, nullptr, &si, &pi); CloseHandle(t); }
    }
    if (!ok) { cmd = std::string("\"") + argv[6] + "\""; ok = CreateProcessA(argv[6], cmd.data(), nullptr, nullptr, TRUE, flags, nullptr, nullptr, &si, &pi); }
    if (!ok) { r.error = "spawn"; r.exitCode = GetLastError(); write(argv[1], r); return 3; }
    if (!AssignProcessToJobObject(job, pi.hProcess)) r.error = "job";

    LARGE_INTEGER freq, a, b; QueryPerformanceFrequency(&freq); QueryPerformanceCounter(&a);
    ResumeThread(pi.hThread);
    if (WaitForSingleObject(pi.hProcess, wall ? wall : INFINITE) == WAIT_TIMEOUT) { r.killed = "time"; TerminateProcess(pi.hProcess, 1); WaitForSingleObject(pi.hProcess, 2000); }
    QueryPerformanceCounter(&b);
    r.wallMs = (b.QuadPart - a.QuadPart) * 1000 / freq.QuadPart;

    DWORD code = 0; GetExitCodeProcess(pi.hProcess, &code); r.exitCode = code;
    FILETIME c, e, k, u;
    if (GetProcessTimes(pi.hProcess, &c, &e, &k, &u)) {
        auto ms = [](FILETIME t) { return ((long long)t.dwHighDateTime << 32 | t.dwLowDateTime) / 10000; };
        r.cpuMs = ms(k) + ms(u);
    }
    JOBOBJECT_EXTENDED_LIMIT_INFORMATION got{};
    if (QueryInformationJobObject(job, JobObjectExtendedLimitInformation, &got, sizeof got, nullptr)) r.memKb = (long long)(got.PeakProcessMemoryUsed >> 10);
    if (!*r.killed && cpu && r.cpuMs >= cpu) r.killed = "time";
    write(argv[1], r);
    return 0;
}
#else
#include <sys/prctl.h>
#include <sys/resource.h>
#include <sys/wait.h>
#include <csignal>
#include <ctime>
#include <unistd.h>

static long long now() { timespec t; clock_gettime(CLOCK_MONOTONIC, &t); return t.tv_sec * 1000LL + t.tv_nsec / 1000000; }
static void cap(int what, rlim_t v) { rlimit l{ v, v }; setrlimit(what, &l); }

int main(int argc, char** argv) {
    if (argc < 7) return 2;
    const long long wall = std::atoll(argv[2]), cpu = std::atoll(argv[3]), mem = std::atoll(argv[4]);
    Report r;
    prctl(PR_SET_PDEATHSIG, SIGKILL);
    const pid_t pid = fork();
    if (pid < 0) { r.error = "spawn"; write(argv[1], r); return 3; }
    if (pid == 0) {
        prctl(PR_SET_PDEATHSIG, SIGKILL);
        prctl(PR_SET_NO_NEW_PRIVS, 1, 0, 0, 0);
        cap(RLIMIT_CORE, 0); cap(RLIMIT_FSIZE, 16 << 20);
        if (mem) cap(RLIMIT_AS, (rlim_t)mem << 20);
        if (cpu) cap(RLIMIT_CPU, cpu / 1000 + 1);
        execl(argv[6], argv[6], (char*)nullptr);
        _exit(127);
    }
    const long long t0 = now();
    int st = 0; rusage ru{};
    while (wait4(pid, &st, WNOHANG, &ru) == 0) {
        if (wall && now() - t0 > wall) { r.killed = "time"; kill(pid, SIGKILL); wait4(pid, &st, 0, &ru); break; }
        usleep(1000);
    }
    r.wallMs = now() - t0;
    r.cpuMs = (ru.ru_utime.tv_sec + ru.ru_stime.tv_sec) * 1000LL + (ru.ru_utime.tv_usec + ru.ru_stime.tv_usec) / 1000;
    r.memKb = ru.ru_maxrss;
    if (WIFSIGNALED(st)) r.signal = WTERMSIG(st); else r.exitCode = WEXITSTATUS(st);
    if (!*r.killed && cpu && (r.cpuMs >= cpu || r.signal == SIGXCPU)) r.killed = "time";
    write(argv[1], r);
    return 0;
}
#endif
