<script setup lang="ts">
const { favoriteIds } = useFavorites()
const { getById } = useDesserts()

const favoriteDesserts = computed(() =>
  favoriteIds.value.map((id) => getById(id)).filter(Boolean),
)

useSeoMeta({
  title: 'Favorites — Creapud',
  description: 'Your saved favorite desserts.',
})
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-12">
    <h1 class="font-serif text-3xl md:text-4xl font-bold text-center mb-2">Your Favorites</h1>
    <p class="text-muted text-center mb-10">Desserts you've saved for later</p>

    <div v-if="favoriteDesserts.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <DessertCard v-for="d in favoriteDesserts" :key="d!.id" :dessert="d!" />
    </div>

    <div v-else class="text-center py-20 text-muted">
      <p class="text-lg">No favorites yet.</p>
      <p class="text-sm mt-1">Browse the <NuxtLink to="/menu" class="text-accent hover:underline">menu</NuxtLink> and tap the heart icon to save desserts.</p>
    </div>
  </div>
</template>
