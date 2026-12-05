// 取件码页内键盘的纯逻辑守卫（上游 #483）。
import { describe, it, expect } from 'vitest'
import {
  KEYPAD_DIGITS,
  KEYPAD_LETTERS,
  PICKUP_ALPHABET,
  keypadBackspace,
  keypadInsert,
  keypadToggle,
} from '../codeKeypad'

describe('PICKUP_ALPHABET', () => {
  it('与 core 码表一致：31 字符，去掉易混淆的 0/O/1/I/L', () => {
    expect(PICKUP_ALPHABET.length).toBe(31)
    for (const ch of ['0', 'O', '1', 'I', 'L']) {
      expect(PICKUP_ALPHABET.includes(ch)).toBe(false)
    }
    // 数字页 + 字母页 = 全码表（键盘不出现打不中的字符，也不漏任何合法字符）
    expect([...KEYPAD_DIGITS, ...KEYPAD_LETTERS].sort().join('')).toBe(
      [...PICKUP_ALPHABET].sort().join(''),
    )
  })

  it('数字页是 2–9 八键，字母页是 23 键', () => {
    expect(KEYPAD_DIGITS.join('')).toBe('23456789')
    expect(KEYPAD_LETTERS.length).toBe(23)
  })
})

describe('keypadToggle', () => {
  it('数字 ⇄ 字母翻面', () => {
    expect(keypadToggle('digits')).toBe('letters')
    expect(keypadToggle('letters')).toBe('digits')
  })
})

describe('keypadInsert', () => {
  it('追加并大写；满位不追', () => {
    expect(keypadInsert('', 'a', 6)).toBe('A')
    expect(keypadInsert('AB', '3', 6)).toBe('AB3')
    expect(keypadInsert('ABCDEF', 'G', 6)).toBe('ABCDEF')
  })

  it('与 CodeBoxes.sanitize 同口径：去非字母数字、取单字符', () => {
    expect(keypadInsert('', '-', 6)).toBe('')
    expect(keypadInsert('', ' a ', 6)).toBe('A')
    expect(keypadInsert('', 'ab', 6)).toBe('A')
  })
})

describe('keypadBackspace', () => {
  it('删最后一位；空串保持空', () => {
    expect(keypadBackspace('ABC')).toBe('AB')
    expect(keypadBackspace('')).toBe('')
  })
})