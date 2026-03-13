<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useUiStore } from '@/stores'
import type { JobPosting } from '@/types'

const props = defineProps<{
  job: JobPosting
}>()

const { t } = useI18n()
const uiStore = useUiStore()

const jobTitle = computed(() => uiStore.locale === 'he' ? props.job.titleHe : props.job.title)
const jobLocation = computed(() => uiStore.locale === 'he' ? props.job.locationHe : props.job.location)
const jobDescription = computed(() => uiStore.locale === 'he' ? props.job.descriptionHe : props.job.description)

const workTypeLabel = computed(() => {
  const labels: Record<string, string> = {
    remote: t('jobs.remote'),
    hybrid: t('jobs.hybrid'),
    onsite: t('jobs.onsite'),
  }
  return labels[props.job.workType] || props.job.workType
})

const workTypeClass = computed(() => {
  const classes: Record<string, string> = {
    remote: 'bg-green-100 text-green-800',
    hybrid: 'bg-blue-100 text-blue-800',
    onsite: 'bg-gray-100 text-gray-800',
  }
  return classes[props.job.workType] || 'bg-gray-100 text-gray-800'
})

const formattedSalary = computed(() => {
  const formatter = new Intl.NumberFormat('he-IL')
  return `₪${formatter.format(props.job.salaryMin)} - ₪${formatter.format(props.job.salaryMax)}`
})

const postedDateFormatted = computed(() => {
  const date = new Date(props.job.postedDate)
  const now = new Date()
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) return t('jobs.today')
  if (diffDays === 1) return t('jobs.yesterday')
  if (diffDays < 7) return `${diffDays} ${t('jobs.daysAgo')}`
  return date.toLocaleDateString(uiStore.locale === 'he' ? 'he-IL' : 'en-US')
})
</script>

<template>
  <div class="card hover:shadow-md transition-shadow duration-200">
    <div class="flex flex-col gap-3">
      <div class="flex items-start justify-between gap-4">
        <div class="flex-1 min-w-0">
          <h3 class="text-lg font-semibold text-dashboard-text truncate">
            {{ jobTitle }}
          </h3>
          <p class="text-dashboard-muted">{{ job.company }}</p>
        </div>
        <span 
          class="px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap"
          :class="workTypeClass"
        >
          {{ workTypeLabel }}
        </span>
      </div>
      
      <div class="flex flex-wrap items-center gap-4 text-sm text-dashboard-muted">
        <div class="flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{{ jobLocation }}</span>
        </div>
        <div class="flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{{ formattedSalary }}</span>
        </div>
        <div class="flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{{ postedDateFormatted }}</span>
        </div>
      </div>
      
      <p class="text-sm text-dashboard-muted line-clamp-2">
        {{ jobDescription }}
      </p>
      
      <div class="flex flex-wrap gap-2">
        <span 
          v-for="skill in job.skills.slice(0, 4)" 
          :key="skill"
          class="px-2 py-1 bg-primary-50 text-primary-700 rounded text-xs font-medium"
        >
          {{ skill }}
        </span>
        <span 
          v-if="job.skills.length > 4"
          class="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium"
        >
          +{{ job.skills.length - 4 }}
        </span>
      </div>
    </div>
  </div>
</template>
