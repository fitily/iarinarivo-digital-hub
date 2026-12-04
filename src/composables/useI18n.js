import { ref, computed, watch } from 'vue'
import { messages, DEFAULT_LANG } from '@/i18n'

const KEY = 'idh-lang'
let initial = DEFAULT_LANG
try {
  const saved = localStorage.getItem(KEY)
  if (saved && messages[saved]) initial = saved
} catch (e) { /* stockage indisponible */ }

// État partagé par toute l'application
const lang = ref(initial)
const t = computed(() => messages[lang.value])

watch(lang, (l) => { document.documentElement.lang = l }, { immediate: true })

export function useI18n() {
  const setLang = (l) => {
    if (!messages[l]) return
    lang.value = l
    try { localStorage.setItem(KEY, l) } catch (e) { /* ignoré */ }
  }
  return { lang, t, setLang }
}
