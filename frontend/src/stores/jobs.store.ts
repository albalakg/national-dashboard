import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { JobPosting, HotJob, JobFilters, WorkType } from '@/types'
import * as api from '@/services/api'

export const useJobsStore = defineStore('jobs', () => {
  const jobs = ref<JobPosting[]>([])
  const hotJobs = ref<HotJob[]>([])
  const selectedJob = ref<JobPosting | null>(null)
  
  const filters = ref<JobFilters>({
    regionId: null,
    industryId: null,
    workType: null,
    searchQuery: '',
  })
  
  const pagination = ref({
    page: 1,
    pageSize: 10,
    total: 0,
  })
  
  const loading = ref(false)
  const hotJobsLoading = ref(false)
  const error = ref<string | null>(null)

  const hasData = computed(() => jobs.value.length > 0)
  const hasHotJobs = computed(() => hotJobs.value.length > 0)
  const totalPages = computed(() => Math.ceil(pagination.value.total / pagination.value.pageSize))

  async function fetchJobs() {
    loading.value = true
    error.value = null
    try {
      const response = await api.getJobs(filters.value, pagination.value.page, pagination.value.pageSize)
      jobs.value = response.jobs
      pagination.value.total = response.total
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load jobs'
      console.error('Error fetching jobs:', e)
    } finally {
      loading.value = false
    }
  }

  async function fetchHotJobs() {
    hotJobsLoading.value = true
    try {
      const response = await api.getHotJobs()
      hotJobs.value = response.hotJobs
    } catch (e) {
      console.error('Error fetching hot jobs:', e)
    } finally {
      hotJobsLoading.value = false
    }
  }

  async function fetchJobById(id: string) {
    loading.value = true
    error.value = null
    try {
      selectedJob.value = await api.getJobById(id)
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load job'
      console.error('Error fetching job:', e)
    } finally {
      loading.value = false
    }
  }

  async function fetchJobsData() {
    loading.value = true
    error.value = null
    try {
      const [jobsResponse, hotJobsResponse] = await Promise.all([
        api.getJobs(filters.value, pagination.value.page, pagination.value.pageSize),
        api.getHotJobs(),
      ])
      jobs.value = jobsResponse.jobs
      pagination.value.total = jobsResponse.total
      hotJobs.value = hotJobsResponse.hotJobs
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load jobs data'
      console.error('Error fetching jobs data:', e)
    } finally {
      loading.value = false
    }
  }

  function setFilter(key: keyof JobFilters, value: string | WorkType | null) {
    filters.value[key] = value as never
    pagination.value.page = 1
  }

  function setSearchQuery(query: string) {
    filters.value.searchQuery = query
    pagination.value.page = 1
  }

  function setPage(page: number) {
    pagination.value.page = page
  }

  function clearFilters() {
    filters.value = {
      regionId: null,
      industryId: null,
      workType: null,
      searchQuery: '',
    }
    pagination.value.page = 1
  }

  function clearError() {
    error.value = null
  }

  return {
    jobs,
    hotJobs,
    selectedJob,
    filters,
    pagination,
    loading,
    hotJobsLoading,
    error,
    hasData,
    hasHotJobs,
    totalPages,
    fetchJobs,
    fetchHotJobs,
    fetchJobById,
    fetchJobsData,
    setFilter,
    setSearchQuery,
    setPage,
    clearFilters,
    clearError,
  }
})
