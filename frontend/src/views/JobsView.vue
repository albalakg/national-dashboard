<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useJobsStore, useRegionsStore, useIndustriesStore } from '@/stores'
import { PageHeader, LoadingSpinner, ErrorMessage } from '@/components/common'
import { JobCard, HotJobsRanking, JobFilters } from '@/components/jobs'
import type { JobFilters as JobFiltersType } from '@/types'

const { t } = useI18n()
const jobsStore = useJobsStore()
const regionsStore = useRegionsStore()
const industriesStore = useIndustriesStore()

onMounted(async () => {
  if (!regionsStore.hasData) {
    regionsStore.fetchRegionComparison()
  }
  if (!industriesStore.hasData) {
    industriesStore.fetchIndustryBreakdown()
  }
  await jobsStore.fetchJobsData()
})

function handleRetry() {
  jobsStore.clearError()
  jobsStore.fetchJobsData()
}

function handleFilterUpdate(updates: Partial<JobFiltersType>) {
  Object.entries(updates).forEach(([key, value]) => {
    jobsStore.setFilter(key as keyof JobFiltersType, value as string | null)
  })
}

function handleSearch() {
  jobsStore.fetchJobs()
}

function handleClearFilters() {
  jobsStore.clearFilters()
  jobsStore.fetchJobs()
}

function handlePageChange(page: number) {
  jobsStore.setPage(page)
  jobsStore.fetchJobs()
}

watch(() => jobsStore.pagination.page, () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
})
</script>

<template>
  <div>
    <PageHeader 
      :title="t('jobs.title')" 
      :subtitle="`${jobsStore.pagination.total} ${t('jobs.availableJobs')}`"
    />

    <div v-if="jobsStore.loading && !jobsStore.hasData" class="flex justify-center py-12">
      <LoadingSpinner size="lg" />
    </div>

    <ErrorMessage 
      v-else-if="jobsStore.error" 
      :message="jobsStore.error"
      @retry="handleRetry"
    />

    <template v-else>
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div class="lg:col-span-1 space-y-6">
          <JobFilters
            :filters="jobsStore.filters"
            @update:filters="handleFilterUpdate"
            @search="handleSearch"
            @clear="handleClearFilters"
          />
          
          <HotJobsRanking 
            :hot-jobs="jobsStore.hotJobs"
            :loading="jobsStore.hotJobsLoading"
          />
        </div>
        
        <div class="lg:col-span-3">
          <div v-if="jobsStore.loading" class="flex justify-center py-8">
            <LoadingSpinner size="md" />
          </div>
          
          <div v-else-if="jobsStore.jobs.length === 0" class="card text-center py-12">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <p class="text-dashboard-muted">{{ t('jobs.noJobs') }}</p>
          </div>
          
          <template v-else>
            <div class="space-y-4 mb-6">
              <JobCard 
                v-for="job in jobsStore.jobs" 
                :key="job.id" 
                :job="job" 
              />
            </div>
            
            <div v-if="jobsStore.totalPages > 1" class="flex items-center justify-center gap-2">
              <button
                class="btn btn-secondary"
                :disabled="jobsStore.pagination.page <= 1"
                @click="handlePageChange(jobsStore.pagination.page - 1)"
              >
                {{ t('jobs.previous') }}
              </button>
              
              <div class="flex items-center gap-1">
                <button
                  v-for="page in Math.min(jobsStore.totalPages, 5)"
                  :key="page"
                  class="w-10 h-10 rounded-lg font-medium transition-colors"
                  :class="page === jobsStore.pagination.page 
                    ? 'bg-primary-500 text-white' 
                    : 'bg-gray-100 text-dashboard-text hover:bg-gray-200'"
                  @click="handlePageChange(page)"
                >
                  {{ page }}
                </button>
              </div>
              
              <button
                class="btn btn-secondary"
                :disabled="jobsStore.pagination.page >= jobsStore.totalPages"
                @click="handlePageChange(jobsStore.pagination.page + 1)"
              >
                {{ t('jobs.next') }}
              </button>
            </div>
          </template>
        </div>
      </div>
    </template>
  </div>
</template>
