import type { Dessert, DessertCategory } from '~/types'

export function useSearch(desserts: Dessert[]) {
  const query = ref('')
  const selectedCategory = ref<DessertCategory | 'All'>('All')

  const filtered = computed(() => {
    let result = desserts
    if (selectedCategory.value !== 'All') {
      result = result.filter((d) => d.category === selectedCategory.value)
    }
    if (query.value.trim()) {
      const q = query.value.toLowerCase()
      result = result.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q)) ||
          d.origin.toLowerCase().includes(q),
      )
    }
    return result
  })

  return { query, selectedCategory, filtered }
}
