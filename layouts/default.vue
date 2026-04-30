<template>
  <div class="min-h-screen flex flex-col bg-surface font-sans text-primary">
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
