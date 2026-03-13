<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useUiStore } from '@/stores'
import { LanguageToggle } from '@/components/common'

const { t } = useI18n()
const uiStore = useUiStore()
</script>

<template>
  <header class="sticky top-0 z-50 bg-white border-b border-dashboard-border px-6 py-4">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-4">
        <button
          @click="uiStore.toggleSidebar"
          class="p-2 rounded-lg hover:bg-gray-100 transition-colors lg:hidden"
          aria-label="Toggle sidebar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-dashboard-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div>
          <h1 class="text-xl font-bold text-dashboard-text">{{ t('app.title') }}</h1>
          <p class="text-sm text-dashboard-muted">{{ t('app.subtitle') }}</p>
        </div>
      </div>
      
      <div class="flex items-center gap-4">
        <LanguageToggle />
      </div>
    </div>
  </header>
</template>
