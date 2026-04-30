import { desserts } from '~/data/desserts'
import { CATEGORIES } from '~/types'
import type { Dessert, DessertCategory } from '~/types'

export function useDesserts() {
  const getAll = (): Dessert[] => desserts

  const getById = (id: string): Dessert | undefined =>
    desserts.find((d) => d.id === id)

  const getByCategory = (category: DessertCategory): Dessert[] =>
    desserts.filter((d) => d.category === category)

  const getCategories = (): DessertCategory[] => CATEGORIES

  const getFeatured = (count = 4): Dessert[] =>
    [...desserts].sort((a, b) => b.rating - a.rating).slice(0, count)

  const getRelated = (id: string, count = 3): Dessert[] => {
    const current = getById(id)
    if (!current) return []
    return desserts
      .filter((d) => d.category === current.category && d.id !== id)
      .slice(0, count)
  }

  return { getAll, getById, getByCategory, getCategories, getFeatured, getRelated }
}
