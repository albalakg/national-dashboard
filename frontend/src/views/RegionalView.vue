<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRegionsStore, useUiStore } from '@/stores'
import { PageHeader, LoadingSpinner, ErrorMessage } from '@/components/common'
import { BarChart } from '@/components/charts'

const { t } = useI18n()
const regionsStore = useRegionsStore()
const uiStore = useUiStore()

onMounted(() => {
  regionsStore.fetchRegionComparison()
})

function handleRetry() {
  regionsStore.clearError()
  regionsStore.fetchRegionComparison()
}

const chartData = computed(() => {
  return regionsStore.regionsWithStats.map(region => ({
    name: uiStore.locale === 'he' ? region.nameHe : region.nameEn,
    value: region.stats.unemployment,
  }))
})

function getRegionName(region: { nameHe: string; nameEn: string }) {
  return uiStore.locale === 'he' ? region.nameHe : region.nameEn
}

function formatNumber(value: number): string {
  return value.toLocaleString()
}

function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`
}
</script>

<template>
  <div>
    <PageHeader 
      :title="t('regional.title')" 
    />

    <div v-if="regionsStore.loading && !regionsStore.hasData" class="flex justify-center py-12">
      <LoadingSpinner size="lg" />
    </div>

    <ErrorMessage 
      v-else-if="regionsStore.error" 
      :message="regionsStore.error"
      @retry="handleRetry"
    />

    <template v-else>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div class="card">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-dashboard-text">{{ t('regional.comparison') }}</h3>
            <select
              v-model="regionsStore.selectedRegionId"
              class="input w-48"
            >
              <option :value="null">{{ t('regional.allRegions') }}</option>
              <option 
                v-for="region in regionsStore.regionsWithStats" 
                :key="region.id" 
                :value="region.id"
              >
                {{ getRegionName(region) }}
              </option>
            </select>
          </div>
          
          <div class="bg-gray-100 rounded-lg h-64 flex items-center justify-center text-dashboard-muted">
            <div class="text-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              <p>Map placeholder - Leaflet integration coming soon</p>
            </div>
          </div>
        </div>

        <BarChart
          :data="chartData"
          :title="t('regional.unemployment')"
          color="#ef4444"
          :value-formatter="(v: number) => `${v}%`"
        />
      </div>

      <div class="card">
        <h3 class="text-lg font-semibold text-dashboard-text mb-4">{{ t('regional.allRegions') }}</h3>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-dashboard-border">
                <th class="text-start py-3 px-4 text-sm font-medium text-dashboard-muted">
                  {{ t('regional.region') }}
                </th>
                <th class="text-start py-3 px-4 text-sm font-medium text-dashboard-muted">
                  {{ t('regional.unemployment') }}
                </th>
                <th class="text-start py-3 px-4 text-sm font-medium text-dashboard-muted">
                  {{ t('regional.jobs') }}
                </th>
                <th class="text-start py-3 px-4 text-sm font-medium text-dashboard-muted">
                  {{ t('regional.population') }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="region in regionsStore.regionsWithStats" 
                :key="region.id"
                class="border-b border-dashboard-border last:border-0 hover:bg-gray-50 transition-colors"
                :class="{ 'bg-primary-50': regionsStore.selectedRegionId === region.id }"
              >
                <td class="py-3 px-4 font-medium text-dashboard-text">
                  {{ getRegionName(region) }}
                </td>
                <td class="py-3 px-4">
                  <span class="text-dashboard-text">{{ formatPercent(region.stats.unemployment) }}</span>
                  <span 
                    class="ms-2 text-sm"
                    :class="region.stats.unemploymentChange < 0 ? 'text-green-600' : 'text-red-600'"
                  >
                    {{ region.stats.unemploymentChange > 0 ? '+' : '' }}{{ region.stats.unemploymentChange }}%
                  </span>
                </td>
                <td class="py-3 px-4 text-dashboard-text">
                  {{ formatNumber(region.stats.jobPostings) }}
                </td>
                <td class="py-3 px-4 text-dashboard-text">
                  {{ formatNumber(region.stats.population) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </template>
  </div>
</template>
