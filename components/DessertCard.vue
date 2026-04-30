<script setup lang="ts">
import type { Dessert } from '~/types'

defineProps<{ dessert: Dessert }>()

const { toggle, isFavorite } = useFavorites()
</script>

<template>
  <div class="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
    <NuxtLink :to="`/menu/${dessert.id}`" class="block">
      <div class="relative overflow-hidden aspect-[3/2]">
        <img
          :src="dessert.image"
          :alt="dessert.name"
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span class="absolute top-3 left-3 bg-card/90 backdrop-blur text-[11px] font-medium px-2.5 py-1 rounded-full text-muted">
          {{ dessert.category }}
        </span>
      </div>
    </NuxtLink>
    <div class="p-4">
      <div class="flex items-start justify-between gap-2">
        <NuxtLink :to="`/menu/${dessert.id}`" class="block">
          <h3 class="font-serif text-lg font-semibold leading-tight text-primary group-hover:text-accent transition-colors">
            {{ dessert.name }}
          </h3>
        </NuxtLink>
        <button
          :aria-label="isFavorite(dessert.id) ? 'Remove from favorites' : 'Add to favorites'"
          class="shrink-0 p-1 transition-colors"
          @click="toggle(dessert.id)"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" :class="isFavorite(dessert.id) ? 'text-red-500 fill-red-500' : 'text-gray-300 hover:text-red-400'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
          </svg>
        </button>
      </div>
      <p class="mt-1 text-xs text-muted">{{ dessert.origin }}</p>
      <RatingStars :rating="dessert.rating" class="mt-2" />
    </div>
  </div>
</template>
