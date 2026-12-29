export interface Completion { label: string; kind: 'header' | 'std' | 'type' | 'keyword' | 'snippet'; detail: string; insert?: string; std?: boolean }
const list = (kind: Completion['kind'], std: boolean, s: string): Completion[] => s.trim().split('\n').map(l => { const [label, detail, insert] = l.split('|').map(x => x.trim()); return { label, detail, insert: insert || undefined, kind, std } })

export const COMPLETIONS: Completion[] = [
  ...list('header', false, `
iostream | girdi ve çıktı
string | std::string
vector | std::vector
algorithm | sort, max, min, find
cmath | sqrt, pow, abs
iomanip | setprecision, setw
array | std::array
map | std::map
set | std::set
unordered_map | std::unordered_map
queue | queue, priority_queue
stack | std::stack
numeric | accumulate, gcd
memory | unique_ptr, shared_ptr
fstream | dosya işlemleri
utility | pair, move
limits | numeric_limits`),
  ...list('std', true, `
cout | ekrana yazar | cout << $0
cin | klavyeden okur | cin >> $0
cerr | hata çıktısı | cerr << $0
getline | satırın tamamını okur | getline(std::cin, \${1:satir})
endl | yeni satır yazar ve tamponu boşaltır
sort | sıralar | sort(\${1:v}.begin(), \${1:v}.end())
max | büyük olanı verir | max(\${1:a}, \${2:b})
min | küçük olanı verir | min(\${1:a}, \${2:b})
swap | iki değişkenin değerini değiştirir | swap(\${1:a}, \${2:b})
abs | mutlak değer | abs(\${1:x})
sqrt | karekök | sqrt(\${1:x})
gcd | en büyük ortak bölen | gcd(\${1:a}, \${2:b})
accumulate | toplam | accumulate(\${1:v}.begin(), \${1:v}.end(), \${2:0})
move | taşıma (move semantics) | move(\${1:x})
make_unique | akıllı işaretçi oluşturur | make_unique<\${1:T}>($2)`),
  ...list('type', true, `
string | metin türü
vector | boyutu değişebilen dizi | vector<\${1:int}> \${2:v}
array | sabit boyutlu dizi | array<\${1:int}, \${2:10}> \${3:a}
pair | ikili | pair<\${1:int}, \${2:int}>
map | anahtar ve değer | map<\${1:std::string}, \${2:int}> \${3:m}
set | tekrarsız sıralı küme | set<\${1:int}> \${2:s}
queue | kuyruk | queue<\${1:int}> \${2:q}
stack | yığın | stack<\${1:int}> \${2:s}`),
  ...list('keyword', false, 'int | 32 bit tam sayı\nlong long | 64 bit tam sayı\ndouble | ondalıklı sayı\nbool | true ya da false\nchar | tek karakter\nvoid | değer döndürmez\nconst | değişmez\nauto | türü derleyici belirler\nstatic_cast | tür dönüşümü | static_cast<${1:double}>(${2:x})\nreturn | fonksiyondan değer döndürür\nbreak | döngüyü bitirir\ncontinue | sonraki tura geçer\ntrue | doğru\nfalse | yanlış\nstruct | yapı\nclass | sınıf\nusing | takma ad\nnamespace | ad alanı\nsizeof | bellek boyutu\nunsigned | işaretsiz'),
  { label: 'for', kind: 'snippet', detail: 'sayaçlı döngü', insert: 'for (int ${1:i} = ${2:0}; ${1:i} < ${3:n}; ++${1:i}) {\n\t$0\n}' },
  { label: 'while', kind: 'snippet', detail: 'koşullu döngü', insert: 'while (${1:kosul}) {\n\t$0\n}' },
  { label: 'if', kind: 'snippet', detail: 'koşul', insert: 'if (${1:kosul}) {\n\t$0\n}' },
  { label: 'ifelse', kind: 'snippet', detail: 'koşul ve aksi', insert: 'if (${1:kosul}) {\n\t$2\n} else {\n\t$0\n}' },
  { label: 'main', kind: 'snippet', detail: 'program iskeleti', insert: '#include <iostream>\n\nint main() {\n\t$0\n\n\treturn 0;\n}' }
]
