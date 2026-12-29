/** Ignores line ending style and trailing whitespace. */
export const normalize = (s: string): string =>
  s.replace(/\r\n?/g, '\n').split('\n').map(l => l.trimEnd()).join('\n').replace(/\n+$/, '')

export const sameOutput = (actual: string, expected: string): boolean => normalize(actual) === normalize(expected)

const squeeze = (s: string): string => s.replace(/\s+/g, '')
const isNumber = (s: string): boolean => /^-?\d+(\.\d+)?$/.test(s)

/** Describes how the output is wrong. Points at a place to look, never at the solution. */
export function explainMismatch(actual: string, expected: string): string | null {
  const a = normalize(actual), e = normalize(expected)
  if (!a.trim()) return 'Programın hiçbir şey yazdırmadı. Sonucu std::cout ile ekrana gönderiyor musun?'
  if (squeeze(a) === squeeze(e)) return 'Değerler doğru, ama boşluk veya satır düzeni farklı. Çıktı biçimini soruyla karşılaştır.'
  if (squeeze(a).toLocaleLowerCase('tr') === squeeze(e).toLocaleLowerCase('tr')) return 'Yalnızca büyük/küçük harf farkı var.'
  if (a !== e && e.length > 0 && a.includes(e) && !isNumber(a)) return 'Doğru cevap çıktının içinde var, ama yanında fazladan metin yazdırıyorsun. Yalnızca istenen değeri yazdır.'
  if (isNumber(a) && isNumber(e)) {
    if (Number(a) === -Number(e)) return 'Sayı doğru, işareti ters.'
    if (Math.abs(Number(a) - Number(e)) === 1) return 'Sonuç yalnızca 1 farklı. Döngünün ilk ve son değerini kontrol et.'
  }
  const al = a.split('\n').length, el = e.split('\n').length
  if (al !== el) return `Beklenen çıktı ${el} satır, seninki ${al} satır.`
  return null
}
