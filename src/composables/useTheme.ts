/**
 * @file useTheme.ts
 * @description Composable para gerenciar tema dark/light
 * @author professional.andrefranceschini@proton.me
 */

import { ref, watch, onMounted } from 'vue'

type Theme = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'izarseg-theme'

// Estado compartilhado entre todas as instâncias
const theme = ref<Theme>('system')
const isDark = ref(false)

export function useTheme() {
  // Detecta preferência do sistema
  const getSystemTheme = (): 'light' | 'dark' => {
    if (typeof window === 'undefined') return 'light'
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  // Aplica o tema ao documento
  const applyTheme = (newTheme: Theme) => {
    if (typeof document === 'undefined') return

    const root = document.documentElement
    const effectiveTheme = newTheme === 'system' ? getSystemTheme() : newTheme

    isDark.value = effectiveTheme === 'dark'

    if (isDark.value) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }

  // Salva tema no localStorage
  const saveTheme = (newTheme: Theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, newTheme)
    } catch (e) {
      console.warn('Não foi possível salvar o tema:', e)
    }
  }

  // Carrega tema do localStorage
  const loadTheme = (): Theme => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'light' || saved === 'dark' || saved === 'system') {
        return saved
      }
    } catch (e) {
      console.warn('Não foi possível carregar o tema:', e)
    }
    return 'system'
  }

  // Define o tema
  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme
    applyTheme(newTheme)
    saveTheme(newTheme)
  }

  // Toggle entre light e dark (ignora system)
  const toggleTheme = () => {
    const newTheme = isDark.value ? 'light' : 'dark'
    setTheme(newTheme)
  }

  // Inicialização
  onMounted(() => {
    // Carrega tema salvo
    theme.value = loadTheme()
    applyTheme(theme.value)

    // Observa mudanças na preferência do sistema
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      const handleChange = () => {
        if (theme.value === 'system') {
          applyTheme('system')
        }
      }

      // Usa addEventListener moderno ou fallback
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handleChange)
      } else {
        // @ts-ignore - fallback para browsers antigos
        mediaQuery.addListener(handleChange)
      }
    }
  })

  // Watch para mudanças no tema
  watch(theme, (newTheme) => {
    applyTheme(newTheme)
  })

  return {
    theme,
    isDark,
    applyTheme,
    setTheme,
    toggleTheme,
  }
}
