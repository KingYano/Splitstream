export function useDarkMode() {
  const isFirstVisit = useState('darkMode:firstVisit', () => true)

  const preference = useCookie<'light' | 'dark' | null>('splitstream-theme', {
    default: () => null,
    maxAge: 60 * 60 * 24 * 365,
  })

  const isDark = useState('darkMode', () => preference.value === 'dark')

  onMounted(() => {
    if (preference.value === null && isFirstVisit.value) {
      isFirstVisit.value = false
      const mql = matchMedia('(prefers-color-scheme: dark)')
      if (mql.matches) {
        isDark.value = true
        preference.value = 'dark'
      } else {
        preference.value = 'light'
      }
    }
  })

  useHead({
    htmlAttrs: {
      class: computed(() => isDark.value ? 'dark' : ''),
    },
  })

  function toggle() {
    isDark.value = !isDark.value
    preference.value = isDark.value ? 'dark' : 'light'
  }

  return { isDark, toggle }
}
