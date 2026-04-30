export interface Dessert {
  id: string
  name: string
  description: string
  image: string
  category: DessertCategory
  origin: string
  rating: number
  tags: string[]
}

export type DessertCategory = 'Cakes' | 'Pastries' | 'Frozen' | 'Chocolate' | 'Plated Desserts'

export const CATEGORIES: DessertCategory[] = ['Cakes', 'Pastries', 'Frozen', 'Chocolate', 'Plated Desserts']
