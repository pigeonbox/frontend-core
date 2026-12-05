<template>
  <div
    class="code-keypad"
    :class="page === 'digits' ? 'grid-digits' : 'grid-letters'"
    role="group"
    :aria-label="t('home.getShare.keypad.label')"
  >
    <button
      v-for="k in keys"
      :key="k"
      type="button"
      class="key"
      :disabled="disabled"
      @click="$emit('insert', k)"
    >
      {{ k }}
    </button>
    <button
      type="button"
      class="key key-fn"
      :disabled="disabled"
      :aria-label="pageToggleLabel"
      @click="page = keypadToggle(page)"
    >
      {{ page === 'digits' ? 'ABC' : '123' }}
    </button>
    <button
      type="button"
      class="key key-fn"
      :disabled="disabled"
      :aria-label="t('home.getShare.keypad.backspace')"
      @click="$emit('backspace')"
    >
      ⌫
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  KEYPAD_DIGITS,
  KEYPAD_LETTERS,
  keypadToggle,
  type KeypadPage,
} from '@/utils/codeKeypad'

/**
 * 取件码页内键盘（上游 #483）：默认数字页，可翻面到字母页。
 * 只产字符事件（insert/backspace），由调用方写入同一个 modelValue——
 * 与逐格系统键盘输入完全等价（不复制一份码状态）。
 */
withDefaults(defineProps<{ disabled?: boolean }>(), { disabled: false })
defineEmits<{
  insert: [ch: string]
  backspace: []
}>()

const { t } = useI18n()
const page = ref<KeypadPage>('digits')
const keys = computed(() => (page.value === 'digits' ? KEYPAD_DIGITS : KEYPAD_LETTERS))
const pageToggleLabel = computed(() =>
  t(page.value === 'digits' ? 'home.getShare.keypad.letters' : 'home.getShare.keypad.digits'),
)
</script>

<style scoped>
.code-keypad {
  display: grid;
  gap: 8px;
  max-width: 360px;
  margin: 12px auto 0;
}

.grid-digits {
  grid-template-columns: repeat(3, 1fr);
}

.grid-letters {
  grid-template-columns: repeat(5, 1fr);
}

.key {
  height: 44px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md, 8px);
  background: var(--color-card-bg);
  color: var(--color-text-primary);
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.12s ease, border-color 0.12s ease;
}

.key:hover:not(:disabled) {
  border-color: var(--primary-color);
}

.key:active:not(:disabled) {
  background: var(--primary-bg);
}

.key:disabled {
  opacity: 0.5;
  cursor: default;
}

.key-fn {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-secondary);
}

.grid-digits .key-fn:first-of-type {
  grid-column: span 2;
}

@media (max-width: 480px) {
  .key {
    height: 40px;
    font-size: 16px;
  }
  .code-keypad {
    gap: 6px;
  }
}
</style>