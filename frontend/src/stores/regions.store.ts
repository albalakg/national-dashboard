import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Region, RegionWithStats, RegionComparison } from '@/types'
import * as api from '@/services/api'

export const useRegionsStore = defineStore('regions', () => {
  const regions = ref<Region[]>([])
  const regionsWithStats = ref<RegionWithStats[]>([])
  const regionComparison = ref<RegionComparison | null>(null)
  const selectedRegionId = ref<string | null>(null)
  
  const loading = ref(false)
  const error = ref<string | null>(null)

  const hasData = computed(() => regions.value.length > 0)

  const selectedRegion = computed(() => {
    if (!selectedRegionId.value) return null
    return regionsWithStats.value.find(r => r.id === selectedRegionId.value) || null
  })

  async function fetchRegions() {
    loading.value = true
    error.value = null
    try {
      regions.value = await api.getRegions()
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load regions'
      console.error('Error fetching regions:', e)
    } finally {
      loading.value = false
    }
  }

  async function fetchRegionsWithStats() {
    loading.value = true
    error.value = null
    try {
      regionsWithStats.value = await api.getRegionsWithStats()
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load regions with stats'
      console.error('Error fetching regions with stats:', e)
    } finally {
      loading.value = false
    }
  }

  async function fetchRegionComparison() {
    loading.value = true
    error.value = null
    try {
      regionComparison.value = await api.getRegionComparison()
      regionsWithStats.value = regionComparison.value.regions
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load region comparison'
      console.error('Error fetching region comparison:', e)
    } finally {
      loading.value = false
    }
  }

  function selectRegion(regionId: string | null) {
    selectedRegionId.value = regionId
  }

  function clearError() {
    error.value = null
  }

  return {
    regions,
    regionsWithStats,
    regionComparison,
    selectedRegionId,
    selectedRegion,
    loading,
    error,
    hasData,
    fetchRegions,
    fetchRegionsWithStats,
    fetchRegionComparison,
    selectRegion,
    clearError,
  }
})
