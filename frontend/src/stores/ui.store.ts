import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { setLocale, getLocale } from '@/i18n'

export type Theme = 'light' | 'dark' | 'system'
export type Locale = 'he' | 'en'

export const useUiStore = defineStore('ui', () => {
  const sidebarOpen = ref(true)
  const theme = ref<Theme>('light')
  const locale = ref<Locale>(getLocale())

  const isRTL = computed(() => locale.value === 'he')
  const direction = computed(() => (locale.value === 'he' ? 'rtl' : 'ltr'))

  function toggleSidebar() {
    sidebarOpen.value = !sidebarOpen.value
  }

  function setSidebarOpen(open: boolean) {
    sidebarOpen.value = open
  }

  function setTheme(newTheme: Theme) {
    theme.value = newTheme
    localStorage.setItem('theme', newTheme)
    applyTheme(newTheme)
  }

  function setLanguage(newLocale: Locale) {
    locale.value = newLocale
    setLocale(newLocale)
    localStorage.setItem('locale', newLocale)
  }

  function toggleLanguage() {
    const newLocale = locale.value === 'he' ? 'en' : 'he'
    setLanguage(newLocale)
  }

  function applyTheme(themeValue: Theme) {
    const root = document.documentElement
    if (themeValue === 'dark' || (themeValue === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }

  function initializeFromStorage() {
    const savedTheme = localStorage.getItem('theme') as Theme | null
    const savedLocale = localStorage.getItem('locale') as Locale | null
    
    if (savedTheme) {
      theme.value = savedTheme
      applyTheme(savedTheme)
    }
    
    if (savedLocale) {
      locale.value = savedLocale
      setLocale(savedLocale)
    }
  }

  watch(locale, (newLocale) => {
    document.documentElement.lang = newLocale
    document.documentElement.dir = newLocale === 'he' ? 'rtl' : 'ltr'
  })

  return {
    sidebarOpen,
    theme,
    locale,
    isRTL,
    direction,
    toggleSidebar,
    setSidebarOpen,
    setTheme,
    setLanguage,
    toggleLanguage,
    initializeFromStorage,
  }
})
