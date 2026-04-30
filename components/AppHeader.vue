<script setup lang="ts">
const { count } = useFavorites()
const mobileOpen = ref(false)
const route = useRoute()

watch(() => route.path, () => { mobileOpen.value = false })

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]
</script>

<template>
  <header class="sticky top-0 z-50 bg-card/80 backdrop-blur border-b border-gray-100">
    <nav class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
      <NuxtLink to="/" class="font-serif text-2xl font-bold tracking-tight text-primary">
        Creapud
      </NuxtLink>

      <!-- Desktop nav -->
      <div class="hidden md:flex items-center gap-8">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="text-sm font-medium text-muted hover:text-primary transition-colors"
          active-class="!text-primary"
        >
          {{ link.label }}
        </NuxtLink>
        <NuxtLink
          to="/favorites"
          class="relative text-sm font-medium text-muted hover:text-primary transition-colors"
          active-class="!text-primary"
        >
          Favorites
          <span
            v-if="count > 0"
            class="absolute -top-2 -right-4 bg-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
          >
            {{ count }}
          </span>
        </NuxtLink>
      </div>

      <!-- Mobile hamburger -->
      <button
        class="md:hidden p-2 text-primary"
        aria-label="Toggle menu"
        @click="mobileOpen = !mobileOpen"
      >
        <svg v-if="!mobileOpen" xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <!-- Mobile menu -->
    <Transition name="slide">
      <div v-if="mobileOpen" class="md:hidden border-t border-gray-100 bg-card px-4 pb-4">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="block py-3 text-sm font-medium text-muted hover:text-primary border-b border-gray-50"
          active-class="!text-primary"
        >
          {{ link.label }}
        </NuxtLink>
        <NuxtLink
          to="/favorites"
          class="block py-3 text-sm font-medium text-muted hover:text-primary"
          active-class="!text-primary"
        >
          Favorites
          <span v-if="count > 0" class="ml-1 text-accent">({{ count }})</span>
        </NuxtLink>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.2s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
