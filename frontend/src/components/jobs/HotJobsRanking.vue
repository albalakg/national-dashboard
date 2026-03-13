<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useUiStore } from '@/stores'
import type { HotJob } from '@/types'

defineProps<{
  hotJobs: HotJob[]
  loading?: boolean
}>()

const { t } = useI18n()
const uiStore = useUiStore()

function getOccupation(job: HotJob) {
  return uiStore.locale === 'he' ? job.occupationHe : job.occupation
}

function formatNumber(value: number): string {
  return value.toLocaleString()
}

function formatCurrency(value: number): string {
  return `₪${value.toLocaleString()}`
}

const trendIcon = computed(() => (trend: string) => {
  if (trend === 'up') return { icon: '↑', class: 'text-green-600' }
  if (trend === 'down') return { icon: '↓', class: 'text-red-600' }
  return { icon: '→', class: 'text-gray-500' }
})
</script>

<template>
  <div class="card">
    <div class="flex items-center gap-2 mb-4">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
      <h3 class="text-lg font-semibold text-dashboard-text">{{ t('jobs.hotJobs') }}</h3>
    </div>
    
    <div v-if="loading" class="flex justify-center py-8">
      <div class="animate-spin h-6 w-6 border-2 border-primary-500 border-t-transparent rounded-full"></div>
    </div>
    
    <div v-else class="space-y-3">
      <div 
        v-for="(job, index) in hotJobs.slice(0, 5)" 
        :key="job.id"
        class="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <div 
          class="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
          :class="index < 3 ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'"
        >
          {{ index + 1 }}
        </div>
        
        <div class="flex-1 min-w-0">
          <p class="font-medium text-dashboard-text truncate">{{ getOccupation(job) }}</p>
          <div class="flex items-center gap-2 text-xs text-dashboard-muted">
            <span>{{ formatNumber(job.openPositions) }} {{ t('jobs.positions') }}</span>
            <span>•</span>
            <span>{{ formatCurrency(job.avgSalary) }}</span>
          </div>
        </div>
        
        <div class="flex items-center gap-1 text-sm font-medium" :class="trendIcon(job.trend).class">
          <span>{{ trendIcon(job.trend).icon }}</span>
          <span>{{ job.demandGrowth.toFixed(1) }}%</span>
        </div>
      </div>
    </div>
  </div>
</template>
