<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
</script>

<template>
  <div class="mb-6">
    <h1 class="text-2xl font-bold text-dashboard-text">{{ title }}</h1>
    <p v-if="subtitle" class="text-dashboard-muted mt-1">{{ subtitle }}</p>
  </div>
</template>
