import type { Diagnostic } from './types'

// GCC and clang messages -> Turkish. $1, $2... are captured parts. The first matching rule wins.
const RULES: [RegExp, string][] = [
  [/expected ['"]?[,;]['"]? or ['"]?[,;]['"]? before (.+)/, '$1 ifadesinden önce ; eksik. Satırın sonunu kontrol et.'],
  [/expected ';' (?:before|after) (.+)/, '$1 ifadesinden önce ; eksik. Satırın sonunu kontrol et.'],
  [/expected '(.)' at end of input/, 'Dosya bitti ama $1 hâlâ eksik. Açtığın her { için bir } olmalı.'],
  [/expected '(.)' before (.+)/, '$2 ifadesinden önce $1 bekleniyordu.'],
  [/'(.+?)' was not declared in this scope; did you mean 'std::(.+?)'/, '$1 standart kütüphanededir, std::$2 yaz.'],
  [/'(.+?)' was not declared in this scope; did you mean '(.+?)'/, '$1 adında bir şey tanımlı değil. $2 mi demek istedin?'],
  [/'(.+?)' was not declared in this scope/, '$1 burada tanınmıyor. Tanımlamadan mı kullandın, yoksa yazımı mı farklı?'],
  [/'(.+?)' is not a member of 'std'/, 'std içinde $1 yok. Yazımını ve gerekli #include satırını kontrol et.'],
  [/'(.+?)' in namespace 'std' does not name/, 'std::$1 için gereken #include satırı eksik.'],
  [/redeclaration of '(.+?)'|conflicting declaration '(.+?)'/, 'Aynı adı bu blokta ikinci kez tanımladın. Yalnızca değer vermek istiyorsan türünü yazma.'],
  [/redefinition of '(.+?)'/, '$1 iki kez tanımlanmış.'],
  [/assignment of read-only|increment of read-only|decrement of read-only/, 'const olarak tanımlanan bir değeri değiştirmeye çalışıyorsun.'],
  [/lvalue required as left operand/, '= işaretinin soluna yalnızca bir değişken gelebilir. Karşılaştırma için == kullan.'],
  [/invalid conversion from '(.+?)' to '(.+?)'|cannot convert '(.+?)' to '(.+?)'/, 'Türler uyuşmuyor: bu değer, beklenen türe çevrilemiyor.'],
  [/narrowing conversion/, 'Süslü parantezle verilen değer bu türe sığmıyor, bilgi kaybolurdu.'],
  [/no match for 'operator>>'.*istream|no match for 'operator>>'/, '>> burada kullanılamıyor. std::cin >> ile bir değişkene okuyorsan yönü doğru, yazdırıyorsan << gerekir.'],
  [/no match for 'operator<<'/, '<< burada kullanılamıyor. Okumak için std::cin >> gerekir. Karşılaştırma yazdırıyorsan paranteze al.'],
  [/no match for 'operator(.+?)'/, '$1 işlemi bu iki tür arasında tanımlı değil.'],
  [/invalid operands of types '(.+?)' and '(.+?)'/, 'Bu işlem $1 ile $2 arasında yapılamaz.'],
  [/missing terminating (.) character/, 'Tırnak açılmış ama aynı satırda kapanmamış.'],
  [/stray '(.+?)' in program/, 'Kodda C++’ın tanımadığı bir karakter var. Başka yerden kopyalanmış eğik tırnak veya Türkçe harf olabilir.'],
  [/'else' without a previous 'if'/, 'Bu else bir if ile eşleşmiyor. if satırının sonunda ; kalmış olabilir.'],
  [/expected primary-expression before (.+)/, '$1 ifadesinden önce bir değer bekleniyordu. Bir işlemin sağı ya da solu boş kalmış olabilir.'],
  [/expected unqualified-id before (.+)/, '$1 burada olamaz. Kod bir fonksiyonun dışında kalmış olabilir, süslü parantezleri say.'],
  [/(.+?) does not name a type/, '$1 bir tür değil. Yazım hatası olabilir ya da komut fonksiyonun dışında kalmıştır.'],
  [/(.+?): No such file or directory/, '$1 adlı başlık bulunamadı. #include satırındaki yazımı kontrol et.'],
  [/too few arguments/, 'Fonksiyona beklediğinden az değer verdin.'],
  [/too many arguments/, 'Fonksiyona beklediğinden çok değer verdin.'],
  [/no matching function for call to '(.+?)\(/, '$1 bu türden veya bu sayıda değerle çağrılamıyor.'],
  [/return-statement with a value/, 'void fonksiyon değer döndüremez.'],
  [/return-statement with no value/, 'Bu fonksiyon bir değer döndürmeli, return yanına değer yaz.'],
  [/(break|continue) statement not within/, '$1 yalnızca döngü içinde kullanılır.'],
  [/'::main' must return 'int'/, 'main her zaman int döndürür: int main()'],
  [/undefined reference to [`'](?:WinMain|main)/, 'main fonksiyonu bulunamadı. Program int main() ile başlar.'],
  [/undefined reference to [`'](.+?)'/, '$1 bildirilmiş ama gövdesi yazılmamış.'],
  [/suggest parentheses around assignment/, 'Koşulda = kullandın, bu atama yapar. Karşılaştırmak için == yaz.'],
  [/comparisons like .* do not have their mathematical meaning/, 'Zincirleme karşılaştırma matematikteki gibi çalışmaz. a < b && b < c yaz.'],
  [/'(.+?)' (?:is|may be) used uninitialized/, '$1 kutusuna değer koymadan onu okuyorsun, içinde rastgele bir şey var.'],
  [/unused variable '(.+?)'/, '$1 tanımlanmış ama hiç kullanılmamış.'],
  [/set but not used/, 'Değişkene değer verilmiş ama bu değer hiç okunmamış.'],
  [/this '(.+?)' clause does not guard/, 'Girinti yanıltıyor: $1 yalnızca ilk satırı kapsıyor. Birden fazla satır için { } kullan.'],
  [/suggest braces around empty body|empty body in/, 'Bu satırın sonundaki ; gövdeyi boş bırakıyor.'],
  [/no return statement in function returning non-void|control reaches end of non-void/, 'Fonksiyon bir değer döndürmeli ama return eksik.'],
  [/division by zero/, 'Sıfıra bölme var, program çalışırken çöker.'],
  [/comparison of integer expressions of different signedness/, 'İşaretli ve işaretsiz sayı karşılaştırılıyor, negatif değerlerde sonuç şaşırtabilir.'],
  [/integer overflow/, 'Bu hesap int sınırını aşıyor. long long kullan.'],
  [/statement has no effect/, 'Bu satır bir şey hesaplıyor ama sonucu kullanmıyor.'],
  // clang wording, used by the live checks of clangd
  [/use of undeclared identifier '(.+?)'; did you mean '(.+?)'/, '$1 adında bir şey tanımlı değil. $2 mi demek istedin?'],
  [/use of undeclared identifier '(cout|cin|cerr|endl|string|vector|sort|max|min)'/, '$1 standart kütüphanededir, std::$1 yaz.'],
  [/use of undeclared identifier '(.+?)'/, '$1 burada tanınmıyor. Tanımlamadan mı kullandın, yoksa yazımı mı farklı?'],
  [/expected ';'/, '; eksik. Satırın sonunu kontrol et.'],
  [/expected expression/, 'Burada bir değer ya da ifade bekleniyordu.'],
  [/expected '(.)'/, 'Burada $1 bekleniyordu.'],
  [/extraneous closing brace/, 'Fazladan bir } var.'],
  [/no member named '(.+?)' in namespace 'std'/, 'std içinde $1 yok. Yazımını ve gerekli #include satırını kontrol et.'],
  [/no member named '(.+?)' in '(.+?)'/, '$2 türünün $1 adında bir üyesi yok.'],
  [/using the result of an assignment as a condition/, 'Koşulda = kullandın, bu atama yapar. Karşılaştırmak için == yaz.'],
  [/cannot initialize|no viable conversion|assigning to '(.+?)' from incompatible type/, 'Türler uyuşmuyor: bu değer, beklenen türe çevrilemiyor.'],
  [/'(.+?)' file not found/, '$1 adlı başlık bulunamadı. #include satırındaki yazımı kontrol et.'],
  [/variable '(.+?)' is uninitialized/, '$1 kutusuna değer koymadan onu okuyorsun, içinde rastgele bir şey var.'],
  [/no matching function for call to '(.+?)'/, '$1 bu türden veya bu sayıda değerle çağrılamıyor.'],
  [/cannot assign to variable '(.+?)' with const-qualified type/, '$1 const olarak tanımlı, değeri değiştirilemez.'],
  [/expression is not assignable/, '= işaretinin soluna yalnızca bir değişken gelebilir. Karşılaştırma için == kullan.'],
  [/unknown type name '(.+?)'/, '$1 bir tür değil. Yazım hatası olabilir ya da std:: eksiktir.'],
  [/ISO C\+\+ forbids comparison between pointer and integer/, 'Metin ile sayı ya da tek karakter karşılaştırılıyor. Tek karakter için tek tırnak kullan.']
]

export function translate(message: string): string | null {
  for (const [re, tr] of RULES) {
    const m = re.exec(message)
    if (m) return tr.replace(/\$(\d)/g, (_, i: string) => tidy(m[+i] ?? ''))
  }
  return null
}
const tidy = (s: string): string => {
  const t = s.replace(/^'(.*)'$/, '$1').replace(/ token$/, '').replace(/^'(.*)'$/, '$1')
  return t === 'numeric constant' ? 'sayı' : t === 'string constant' ? 'metin' : t
}

export function parseDiagnostics(raw: string): Diagnostic[] {
  const out: Diagnostic[] = [], seen = new Set<string>()
  const text = raw.replace(/[‘’]/g, "'").replace(/\r/g, '')
  for (const line of text.split('\n')) {
    const m = /^(?:.*[\\/])?main\.cpp:(\d+):(?:(\d+):)? (fatal error|error|warning): (.*)$/.exec(line)
    if (m) {
      const message = m[4].replace(/ \[-W[^\]]*\]$/, ''), key = m[1] + message
      if (seen.has(key)) continue
      seen.add(key)
      out.push({ line: +m[1], column: +(m[2] ?? 1), severity: m[3] === 'warning' ? 'warning' : 'error', message, tr: translate(message) })
      continue
    }
    const u = /undefined reference to [`'].+?'/.exec(line)
    if (u && !seen.has(u[0])) { seen.add(u[0]); out.push({ line: 1, column: 1, severity: 'error', message: u[0], tr: translate(u[0]) }) }
  }
  return out
}

/** GCC reports some missing semicolons on the next line. This moves the mark to the end of the line that lacks it. */
export function relocate(list: Diagnostic[], code: string): Diagnostic[] {
  const lines = code.split('\n')
  return list.map(d => {
    if (!/^expected .*';'.* before /.test(d.message) || (lines[d.line - 1] ?? '').slice(0, d.column - 1).trim()) return d
    let i = d.line - 2
    while (i >= 0 && !lines[i].trim()) i--
    return i < 0 ? d : { ...d, line: i + 1, column: lines[i].trimEnd().length + 1 }
  })
}
