// 取件码页内键盘（上游 #483：九宫格 + 数字/字母翻面）的纯逻辑层。
//
// 字符集与 core 的 6 位取件码表逐字一致（core/app/anonymous/anonymous.go：
// "ABCDEFGHJKMNPQRSTUVWXYZ23456789"，去掉易混淆的 0/O/1/I/L）——
// 键盘上不出现必然打不中的字符，比 T9 猜测更贴合本产品的显式码表。
export const PICKUP_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'

export type KeypadPage = 'digits' | 'letters'

/** 数字页：2–9 八键（0/1 不在码表，不出现）。 */
export const KEYPAD_DIGITS: readonly string[] = '23456789'.split('')

/** 字母页：A–Z 去掉 I/O/L（23 键）。 */
export const KEYPAD_LETTERS: readonly string[] = PICKUP_ALPHABET.split('').filter(
  (c) => c >= 'A' && c <= 'Z',
)

/** 翻面：数字 ⇄ 字母。 */
export const keypadToggle = (page: KeypadPage): KeypadPage =>
  page === 'digits' ? 'letters' : 'digits'

/** 追加一位（满位不追）；归一化口径与 CodeBoxes.sanitize 一致（大写、去非字母数字）。 */
export const keypadInsert = (code: string, ch: string, length: number): string => {
  const c = ch
    .replace(/[^A-Za-z0-9]/g, '')
    .toUpperCase()
    .slice(0, 1)
  if (!c || code.length >= length) return code
  return (code + c).slice(0, length)
}

/** 退格：删最后一位（空串保持空）。 */
export const keypadBackspace = (code: string): string => code.slice(0, -1)