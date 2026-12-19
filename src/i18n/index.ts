import { computed } from 'vue'
import { useSettingsStore } from '@/stores/settingsStore'
import en from './en'
import de from './de'

type TranslationKey = keyof typeof en
const messages: Record<string, Record<string, string>> = { en, de }

export function useI18n() {
  const settingsStore = useSettingsStore()

  const locale = computed(() => settingsStore.locale)

  function t(key: TranslationKey, params?: Record<string, string | number>): string {
    const msg = messages[locale.value]?.[key] ?? messages.en[key] ?? key
    if (!params) return msg
    return msg.replace(/\{(\w+)\}/g, (_, k) => String(params[k] ?? `{${k}}`))
  }

  return { t, locale }
}
