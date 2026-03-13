import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { KpiSummary, UnemploymentTrend, UnemploymentData } from '@/types'
import * as api from '@/services/api'

export const useIndicatorsStore = defineStore('indicators', () => {
  const kpiSummary = ref<KpiSummary | null>(null)
  const unemploymentTrend = ref<UnemploymentTrend | null>(null)
  const unemploymentByRegion = ref<UnemploymentData[]>([])
  
  const loading = ref(false)
  const error = ref<string | null>(null)

  const hasData = computed(() => kpiSummary.value !== null)

  async function fetchKpiSummary() {
    loading.value = true
    error.value = null
    try {
      kpiSummary.value = await api.getKpiSummary()
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load KPI summary'
      console.error('Error fetching KPI summary:', e)
    } finally {
      loading.value = false
    }
  }

  async function fetchUnemploymentTrend() {
    loading.value = true
    error.value = null
    try {
      unemploymentTrend.value = await api.getUnemploymentTrend()
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load unemployment trend'
      console.error('Error fetching unemployment trend:', e)
    } finally {
      loading.value = false
    }
  }

  async function fetchUnemploymentByRegion(regionId?: string) {
    loading.value = true
    error.value = null
    try {
      unemploymentByRegion.value = await api.getUnemploymentByRegion(regionId)
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load regional unemployment'
      console.error('Error fetching regional unemployment:', e)
    } finally {
      loading.value = false
    }
  }

  async function fetchDashboardData() {
    loading.value = true
    error.value = null
    try {
      const [summary, trend] = await Promise.all([
        api.getKpiSummary(),
        api.getUnemploymentTrend(),
      ])
      kpiSummary.value = summary
      unemploymentTrend.value = trend
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load dashboard data'
      console.error('Error fetching dashboard data:', e)
    } finally {
      loading.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    kpiSummary,
    unemploymentTrend,
    unemploymentByRegion,
    loading,
    error,
    hasData,
    fetchKpiSummary,
    fetchUnemploymentTrend,
    fetchUnemploymentByRegion,
    fetchDashboardData,
    clearError,
  }
})
