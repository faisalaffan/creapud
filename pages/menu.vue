<script setup lang="ts">
import type { DessertCategory } from '~/types'
import { CATEGORIES } from '~/types'

const { getAll } = useDesserts()
const { query, selectedCategory, filtered } = useSearch(getAll())

const route = useRoute()
if (route.query.category) {
  selectedCategory.value = route.query.category as DessertCategory
}

useSeoMeta({
  title: 'Menu — Creapud',
  description: 'Browse our full collection of creative artisan desserts.',
})
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-12">
    <h1 class="font-serif text-3xl md:text-4xl font-bold text-center mb-2">Our Menu</h1>
    <p class="text-muted text-center mb-10">Discover desserts crafted with passion from around the world</p>

    <!-- Search -->
    <div class="max-w-md mx-auto mb-8">
      <input
        v-model="query"
        type="search"
        placeholder="Search desserts, tags, or origins..."
        class="w-full px-4 py-3 rounded-full border border-gray-200 bg-card text-sm focus:outline-none focus:border-accent transition-colors"
      />
    </div>

    <!-- Category filters -->
    <div class="flex flex-wrap justify-center gap-2 mb-10">
      <button
        :class="selectedCategory === 'All' ? 'bg-primary text-white' : 'bg-card text-muted hover:border-accent hover:text-accent'"
        class="px-4 py-2 rounded-full text-sm font-medium border border-gray-200 transition-colors"
        @click="selectedCategory = 'All'"
      >
        All
      </button>
      <button
        v-for="cat in CATEGORIES"
        :key="cat"
        :class="selectedCategory === cat ? 'bg-primary text-white border-primary' : 'bg-card text-muted hover:border-accent hover:text-accent'"
        class="px-4 py-2 rounded-full text-sm font-medium border border-gray-200 transition-colors"
        @click="selectedCategory = cat"
      >
        {{ cat }}
      </button>
    </div>

    <!-- Grid -->
    <TransitionGroup
      name="list"
      tag="div"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <DessertCard v-for="d in filtered" :key="d.id" :dessert="d" />
    </TransitionGroup>

    <!-- Empty state -->
    <div v-if="filtered.length === 0" class="text-center py-20 text-muted">
      <p class="text-lg">No desserts found.</p>
      <p class="text-sm mt-1">Try a different search or category.</p>
    </div>
  </div>
</template>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
