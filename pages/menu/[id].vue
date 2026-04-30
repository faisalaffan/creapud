<script setup lang="ts">
const route = useRoute()
const { getById, getRelated } = useDesserts()
const { toggle, isFavorite } = useFavorites()

const dessert = getById(route.params.id as string)

if (!dessert) {
  throw createError({ statusCode: 404, statusMessage: 'Dessert not found' })
}

const related = getRelated(dessert.id)

useSeoMeta({
  title: `${dessert.name} — Creapud`,
  description: dessert.description,
})
</script>

<template>
  <div v-if="dessert" class="max-w-6xl mx-auto px-4 py-12">
    <!-- Back -->
    <NuxtLink to="/menu" class="inline-flex items-center gap-1 text-sm text-muted hover:text-accent transition-colors mb-8">
      <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
      </svg>
      Back to Menu
    </NuxtLink>

    <div class="grid md:grid-cols-2 gap-10">
      <!-- Image -->
      <div class="rounded-2xl overflow-hidden aspect-[4/3]">
        <img :src="dessert.image" :alt="dessert.name" class="w-full h-full object-cover" />
      </div>

      <!-- Info -->
      <div class="flex flex-col justify-center">
        <span class="text-accent text-sm font-medium tracking-wide uppercase">{{ dessert.category }}</span>
        <h1 class="font-serif text-3xl md:text-4xl font-bold mt-2">{{ dessert.name }}</h1>
        <p class="text-muted text-sm mt-2">Origin: {{ dessert.origin }}</p>
        <RatingStars :rating="dessert.rating" class="mt-3" />
        <p class="mt-6 text-muted leading-relaxed">{{ dessert.description }}</p>

        <!-- Tags -->
        <div class="flex flex-wrap gap-2 mt-6">
          <span
            v-for="tag in dessert.tags"
            :key="tag"
            class="px-3 py-1 bg-surface rounded-full text-xs font-medium text-muted"
          >
            {{ tag }}
          </span>
        </div>

        <!-- Favorite button -->
        <button
          class="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-colors self-start"
          :class="isFavorite(dessert.id) ? 'bg-red-50 text-red-500' : 'bg-surface text-muted hover:text-red-500'"
          @click="toggle(dessert.id)"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" :class="isFavorite(dessert.id) ? 'fill-red-500' : ''" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
          </svg>
          {{ isFavorite(dessert.id) ? 'Saved to Favorites' : 'Add to Favorites' }}
        </button>
      </div>
    </div>

    <!-- Related -->
    <section v-if="related.length" class="mt-20">
      <h2 class="font-serif text-2xl font-semibold mb-8">You Might Also Like</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <DessertCard v-for="d in related" :key="d.id" :dessert="d" />
      </div>
    </section>
  </div>
</template>
