<script setup lang="ts">
import { onMounted, computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useIndustriesStore, useUiStore } from '@/stores'
import { PageHeader, LoadingSpinner, ErrorMessage } from '@/components/common'
import { PieChart } from '@/components/charts'

const { t } = useI18n()
const industriesStore = useIndustriesStore()
const uiStore = useUiStore()
const searchInput = ref('')

onMounted(() => {
  industriesStore.fetchIndustryBreakdown()
})

function handleRetry() {
  industriesStore.clearError()
  industriesStore.fetchIndustryBreakdown()
}

function handleSearch() {
  industriesStore.setSearchQuery(searchInput.value)
}

const pieChartData = computed(() => {
  return industriesStore.sortedByEmployees.slice(0, 10).map(industry => ({
    name: uiStore.locale === 'he' ? industry.nameHe : industry.nameEn,
    value: industry.stats.employees,
  }))
})

const filteredIndustries = computed(() => {
  if (!searchInput.value) return industriesStore.sortedByEmployees
  const query = searchInput.value.toLowerCase()
  return industriesStore.sortedByEmployees.filter(
    i => i.nameHe.includes(searchInput.value) || i.nameEn.toLowerCase().includes(query)
  )
})

function getIndustryName(industry: { nameHe: string; nameEn: string }) {
  return uiStore.locale === 'he' ? industry.nameHe : industry.nameEn
}

function formatNumber(value: number): string {
  return value.toLocaleString()
}

function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`
}

function formatCurrency(value: number): string {
  return `₪${value.toLocaleString()}`
}
</script>

<template>
  <div>
    <PageHeader 
      :title="t('industry.title')" 
    />

    <div v-if="industriesStore.loading && !industriesStore.hasData" class="flex justify-center py-12">
      <LoadingSpinner size="lg" />
    </div>

    <ErrorMessage 
      v-else-if="industriesStore.error" 
      :message="industriesStore.error"
      @retry="handleRetry"
    />

    <template v-else>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <PieChart
          :data="pieChartData"
          :title="t('industry.breakdown')"
          donut
          height="400px"
        />

        <div class="card">
          <h3 class="text-lg font-semibold text-dashboard-text mb-4">
            {{ t('industry.title') }}
          </h3>
          
          <div class="mb-4">
            <input
              v-model="searchInput"
              type="text"
              :placeholder="t('industry.search')"
              class="input"
              @input="handleSearch"
            />
          </div>

          <div class="space-y-3 max-h-80 overflow-y-auto">
            <div
              v-for="industry in industriesStore.sortedByGrowth.slice(0, 5)"
              :key="industry.id"
              class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div>
                <p class="font-medium text-dashboard-text">{{ getIndustryName(industry) }}</p>
                <p class="text-sm text-dashboard-muted">
                  {{ formatNumber(industry.stats.employees) }} {{ t('industry.employees') }}
                </p>
              </div>
              <div class="text-end">
                <p 
                  class="font-semibold"
                  :class="industry.stats.growth >= 0 ? 'text-green-600' : 'text-red-600'"
                >
                  {{ industry.stats.growth >= 0 ? '+' : '' }}{{ formatPercent(industry.stats.growth) }}
                </p>
                <p class="text-sm text-dashboard-muted">{{ t('industry.growth') }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-dashboard-text">
            {{ t('industry.title') }}
          </h3>
          <p v-if="industriesStore.industryBreakdown" class="text-sm text-dashboard-muted">
            {{ formatNumber(industriesStore.industryBreakdown.totalEmployees) }} {{ t('industry.employees') }}
          </p>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-dashboard-border">
                <th class="text-start py-3 px-4 text-sm font-medium text-dashboard-muted">
                  {{ t('industry.industry') }}
                </th>
                <th class="text-start py-3 px-4 text-sm font-medium text-dashboard-muted">
                  {{ t('industry.employees') }}
                </th>
                <th class="text-start py-3 px-4 text-sm font-medium text-dashboard-muted">
                  {{ t('industry.share') }}
                </th>
                <th class="text-start py-3 px-4 text-sm font-medium text-dashboard-muted">
                  {{ t('industry.growth') }}
                </th>
                <th class="text-start py-3 px-4 text-sm font-medium text-dashboard-muted">
                  {{ t('dashboard.avgWage') }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="industry in filteredIndustries" 
                :key="industry.id"
                class="border-b border-dashboard-border last:border-0 hover:bg-gray-50 transition-colors"
              >
                <td class="py-3 px-4 font-medium text-dashboard-text">
                  {{ getIndustryName(industry) }}
                </td>
                <td class="py-3 px-4 text-dashboard-text">
                  {{ formatNumber(industry.stats.employees) }}
                </td>
                <td class="py-3 px-4 text-dashboard-text">
                  {{ formatPercent(industry.stats.share) }}
                </td>
                <td class="py-3 px-4">
                  <span 
                    :class="industry.stats.growth >= 0 ? 'text-green-600' : 'text-red-600'"
                  >
                    {{ industry.stats.growth >= 0 ? '+' : '' }}{{ formatPercent(industry.stats.growth) }}
                  </span>
                </td>
                <td class="py-3 px-4 text-dashboard-text">
                  {{ formatCurrency(industry.stats.avgWage) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </template>
  </div>
</template>
