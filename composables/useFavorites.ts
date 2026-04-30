const STORAGE_KEY = 'creapud-favorites'

const favoriteIds = ref<string[]>([])
let initialized = false

function loadFromStorage() {
  if (initialized || !import.meta.client) return
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) favoriteIds.value = JSON.parse(stored)
  } catch { /* ignore */ }
  initialized = true
}

function saveToStorage() {
  if (!import.meta.client) return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds.value))
}

export function useFavorites() {
  loadFromStorage()

  const toggle = (id: string) => {
    const idx = favoriteIds.value.indexOf(id)
    if (idx === -1) {
      favoriteIds.value.push(id)
    } else {
      favoriteIds.value.splice(idx, 1)
    }
    saveToStorage()
  }

  const isFavorite = (id: string): boolean => favoriteIds.value.includes(id)

  const count = computed(() => favoriteIds.value.length)

  return { favoriteIds, toggle, isFavorite, count }
}
