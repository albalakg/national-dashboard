import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Industry, IndustryWithStats, IndustryBreakdown } from '@/types'
import * as api from '@/services/api'

export const useIndustriesStore = defineStore('industries', () => {
  const industries = ref<Industry[]>([])
  const industriesWithStats = ref<IndustryWithStats[]>([])
  const industryBreakdown = ref<IndustryBreakdown | null>(null)
  const searchQuery = ref('')
  
  const loading = ref(false)
  const error = ref<string | null>(null)

  const hasData = computed(() => industries.value.length > 0)

  const filteredIndustries = computed(() => {
    if (!searchQuery.value) return industriesWithStats.value
    const query = searchQuery.value.toLowerCase()
    return industriesWithStats.value.filter(
      i => i.nameHe.includes(searchQuery.value) || i.nameEn.toLowerCase().includes(query)
    )
  })

  const sortedByEmployees = computed(() => {
    return [...industriesWithStats.value].sort((a, b) => b.stats.employees - a.stats.employees)
  })

  const sortedByGrowth = computed(() => {
    return [...industriesWithStats.value].sort((a, b) => b.stats.growth - a.stats.growth)
  })

  async function fetchIndustries() {
    loading.value = true
    error.value = null
    try {
      industries.value = await api.getIndustries()
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load industries'
      console.error('Error fetching industries:', e)
    } finally {
      loading.value = false
    }
  }

  async function fetchIndustriesWithStats(search?: string) {
    loading.value = true
    error.value = null
    try {
      industriesWithStats.value = await api.getIndustriesWithStats(search)
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load industries with stats'
      console.error('Error fetching industries with stats:', e)
    } finally {
      loading.value = false
    }
  }

  async function fetchIndustryBreakdown(search?: string) {
    loading.value = true
    error.value = null
    try {
      industryBreakdown.value = await api.getIndustryBreakdown(search)
      industriesWithStats.value = industryBreakdown.value.industries
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load industry breakdown'
      console.error('Error fetching industry breakdown:', e)
    } finally {
      loading.value = false
    }
  }

  function setSearchQuery(query: string) {
    searchQuery.value = query
  }

  function clearError() {
    error.value = null
  }

  return {
    industries,
    industriesWithStats,
    industryBreakdown,
    searchQuery,
    filteredIndustries,
    sortedByEmployees,
    sortedByGrowth,
    loading,
    error,
    hasData,
    fetchIndustries,
    fetchIndustriesWithStats,
    fetchIndustryBreakdown,
    setSearchQuery,
    clearError,
  }
})
