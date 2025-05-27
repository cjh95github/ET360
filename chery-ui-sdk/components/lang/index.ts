import { reactive } from 'vue'
import en from '../locales/en.json'
import zh from '../locales/zh.json'

const messages = {
  en,
  zh
}

const state = reactive({
  locale: 'zh' // 默认语言
})

export function setLocale(lang: string) {
  if (messages[lang]) {
    state.locale = lang
  }
}

export function t(key: string): string {
  const langPack = messages[state.locale] || {}
  return langPack[key] || key
}

export function useLang() {
  return {
    locale: state,
    setLocale,
    t
  }
}
