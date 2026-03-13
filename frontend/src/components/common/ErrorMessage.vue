<script setup lang="ts">
import { useI18n } from 'vue-i18n'

defineProps<{
  message?: string
}>()

const emit = defineEmits<{
  retry: []
}>()

const { t } = useI18n()
</script>

<template>
  <div class="flex flex-col items-center justify-center p-8 text-center">
    <div class="text-red-500 mb-4">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    </div>
    <p class="text-dashboard-text font-medium mb-2">
      {{ message || t('common.error') }}
    </p>
    <button
      @click="emit('retry')"
      class="btn-primary mt-4"
    >
      {{ t('common.retry') }}
    </button>
  </div>
</template>
