<script setup lang="ts">
useSeoMeta({
  title: 'Contact — Creapud',
  description: 'Get in touch with the Creapud team.',
})

const form = reactive({ name: '', email: '', message: '' })
const errors = reactive({ name: '', email: '', message: '' })
const submitted = ref(false)

function validate(): boolean {
  errors.name = form.name.trim() ? '' : 'Name is required'
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? '' : 'Valid email is required'
  errors.message = form.message.trim() ? '' : 'Message is required'
  return !errors.name && !errors.email && !errors.message
}

function handleSubmit() {
  if (!validate()) return
  submitted.value = true
}
</script>

<template>
  <div class="max-w-xl mx-auto px-4 py-16">
    <h1 class="font-serif text-3xl md:text-4xl font-bold text-center mb-2">Contact Us</h1>
    <p class="text-muted text-center mb-10">We'd love to hear from you</p>

    <div v-if="submitted" class="text-center py-16">
      <p class="text-2xl font-serif font-semibold text-primary mb-2">Thank you!</p>
      <p class="text-muted">Your message has been received. We'll get back to you soon.</p>
    </div>

    <form v-else class="space-y-6" @submit.prevent="handleSubmit">
      <div>
        <label for="name" class="block text-sm font-medium text-primary mb-1">Name</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          class="w-full px-4 py-3 rounded-xl border border-gray-200 bg-card text-sm focus:outline-none focus:border-accent transition-colors"
        />
        <p v-if="errors.name" class="text-red-500 text-xs mt-1">{{ errors.name }}</p>
      </div>
      <div>
        <label for="email" class="block text-sm font-medium text-primary mb-1">Email</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          class="w-full px-4 py-3 rounded-xl border border-gray-200 bg-card text-sm focus:outline-none focus:border-accent transition-colors"
        />
        <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
      </div>
      <div>
        <label for="message" class="block text-sm font-medium text-primary mb-1">Message</label>
        <textarea
          id="message"
          v-model="form.message"
          rows="5"
          class="w-full px-4 py-3 rounded-xl border border-gray-200 bg-card text-sm focus:outline-none focus:border-accent transition-colors resize-none"
        />
        <p v-if="errors.message" class="text-red-500 text-xs mt-1">{{ errors.message }}</p>
      </div>
      <button
        type="submit"
        class="w-full py-3 bg-primary text-white text-sm font-medium rounded-full hover:bg-accent transition-colors"
      >
        Send Message
      </button>
    </form>
  </div>
</template>
