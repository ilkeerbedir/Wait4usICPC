// Linked into every program that the app builds.
#include <cstdio>
#include <cstdlib>

// Turns off output buffering in interactive runs, so text reaches the terminal at once.
namespace { struct Unbuffered { Unbuffered() { if (std::getenv("W4U_UNBUFFERED")) std::setvbuf(stdout, nullptr, _IONBF, 0); } } unbuffered; }

#ifdef _WIN32
#define WIN32_LEAN_AND_MEAN
#include <windows.h>
// A crash ends the program at once with its error code, without an error report or a debugger window.
// The filter of the C++ runtime comes first, because it handles signals and uncaught exceptions.
namespace {
LPTOP_LEVEL_EXCEPTION_FILTER runtimeFilter;
LONG WINAPI onCrash(EXCEPTION_POINTERS* e) {
    const LONG r = runtimeFilter ? runtimeFilter(e) : EXCEPTION_CONTINUE_SEARCH;
    if (r != EXCEPTION_CONTINUE_EXECUTION) TerminateProcess(GetCurrentProcess(), e->ExceptionRecord->ExceptionCode);
    return r;
}
struct Crash {
    Crash() {
        ULONG reserve = 16384; // room for the filter after a stack overflow
        SetThreadStackGuarantee(&reserve);
        runtimeFilter = SetUnhandledExceptionFilter(onCrash);
    }
} crash;
}
#endif
