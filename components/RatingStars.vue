<script setup lang="ts">
const props = defineProps<{ rating: number }>()

const stars = computed(() => {
  const full = Math.floor(props.rating)
  const half = props.rating % 1 >= 0.3 ? 1 : 0
  const empty = 5 - full - half
  return { full, half, empty }
})
</script>

<template>
  <div class="flex items-center gap-0.5" :aria-label="`Rating: ${rating} out of 5`">
    <!-- Full stars -->
    <svg v-for="i in stars.full" :key="'f' + i" class="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
    <!-- Half star -->
    <svg v-if="stars.half" class="w-4 h-4 text-accent" viewBox="0 0 20 20">
      <defs>
        <linearGradient id="halfGrad">
          <stop offset="50%" stop-color="currentColor" />
          <stop offset="50%" stop-color="#d1d5db" />
        </linearGradient>
      </defs>
      <path fill="url(#halfGrad)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
    <!-- Empty stars -->
    <svg v-for="i in stars.empty" :key="'e' + i" class="w-4 h-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
    <span class="ml-1 text-xs text-muted">{{ rating.toFixed(1) }}</span>
  </div>
</template>
