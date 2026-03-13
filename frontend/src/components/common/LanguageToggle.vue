<script setup lang="ts">
import { useUiStore } from '@/stores'

const uiStore = useUiStore()
</script>

<template>
  <button
    @click="uiStore.toggleLanguage"
    class="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashboard-border 
           bg-white hover:bg-gray-50 transition-colors duration-200 text-sm font-medium"
    :title="uiStore.locale === 'he' ? 'Switch to English' : 'עבור לעברית'"
  >
    <span class="text-dashboard-muted">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
      </svg>
    </span>
    <span>{{ uiStore.locale === 'he' ? 'EN' : 'עב' }}</span>
  </button>
</template>
