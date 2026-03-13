<script setup lang="ts">
import { onMounted } from 'vue'
import { useUiStore } from '@/stores'
import AppHeader from './AppHeader.vue'
import AppSidebar from './AppSidebar.vue'

const uiStore = useUiStore()

onMounted(() => {
  uiStore.initializeFromStorage()
})
</script>

<template>
  <div class="min-h-screen bg-dashboard-bg">
    <AppHeader />
    <div class="flex">
      <AppSidebar 
        v-show="uiStore.sidebarOpen" 
        class="hidden lg:block flex-shrink-0"
      />
      <main class="flex-1 p-6 min-h-[calc(100vh-72px)]">
        <slot />
      </main>
    </div>
  </div>
</template>
