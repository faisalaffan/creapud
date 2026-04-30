<script setup lang="ts">
const { getFeatured, getCategories } = useDesserts()

const featured = getFeatured(4)
const categories = getCategories()

useSeoMeta({
  title: 'Creapud — Creative Artisan Desserts',
  description: 'Discover a curated collection of the world\'s most creative and unique artisan desserts.',
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative bg-card">
      <div class="max-w-6xl mx-auto px-4 py-24 md:py-36 text-center">
        <p class="text-accent text-sm font-medium tracking-widest uppercase mb-4">Artisan Desserts</p>
        <h1 class="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-primary">
          Where Art Meets<br />Sweetness
        </h1>
        <p class="mt-6 text-muted max-w-xl mx-auto text-lg">
          A curated collection of the world's most creative and unique desserts, crafted by visionary pastry artisans.
        </p>
        <NuxtLink
          to="/menu"
          class="inline-block mt-8 px-8 py-3 bg-primary text-white text-sm font-medium rounded-full hover:bg-accent transition-colors"
        >
          Explore Menu
        </NuxtLink>
      </div>
    </section>

    <!-- Categories -->
    <section class="max-w-6xl mx-auto px-4 py-16">
      <h2 class="font-serif text-2xl md:text-3xl font-semibold text-center mb-10">Categories</h2>
      <div class="flex flex-wrap justify-center gap-3">
        <NuxtLink
          v-for="cat in categories"
          :key="cat"
          :to="{ path: '/menu', query: { category: cat } }"
          class="px-5 py-2.5 border border-gray-200 rounded-full text-sm font-medium text-muted hover:border-accent hover:text-accent transition-colors"
        >
          {{ cat }}
        </NuxtLink>
      </div>
    </section>

    <!-- Featured -->
    <section class="max-w-6xl mx-auto px-4 pb-20">
      <h2 class="font-serif text-2xl md:text-3xl font-semibold text-center mb-10">Top Rated</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DessertCard v-for="d in featured" :key="d.id" :dessert="d" />
      </div>
      <div class="text-center mt-10">
        <NuxtLink
          to="/menu"
          class="text-sm font-medium text-accent hover:underline"
        >
          View all desserts →
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
