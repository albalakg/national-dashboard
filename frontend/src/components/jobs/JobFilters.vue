<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useUiStore, useRegionsStore, useIndustriesStore } from '@/stores'
import type { JobFilters, WorkType } from '@/types'

defineProps<{
  filters: JobFilters
}>()

const emit = defineEmits<{
  (e: 'update:filters', filters: Partial<JobFilters>): void
  (e: 'search'): void
  (e: 'clear'): void
}>()

const { t } = useI18n()
const uiStore = useUiStore()
const regionsStore = useRegionsStore()
const industriesStore = useIndustriesStore()

function getRegionName(region: { nameHe: string; nameEn: string }) {
  return uiStore.locale === 'he' ? region.nameHe : region.nameEn
}

function getIndustryName(industry: { nameHe: string; nameEn: string }) {
  return uiStore.locale === 'he' ? industry.nameHe : industry.nameEn
}

function handleSearchInput(event: Event) {
  const value = (event.target as HTMLInputElement).value
  emit('update:filters', { searchQuery: value })
}

function handleRegionChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value
  emit('update:filters', { regionId: value || null })
  emit('search')
}

function handleIndustryChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value
  emit('update:filters', { industryId: value || null })
  emit('search')
}

function handleWorkTypeChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value as WorkType | ''
  emit('update:filters', { workType: value || null })
  emit('search')
}

function handleSearchKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter') {
    emit('search')
  }
}
</script>

<template>
  <div class="card">
    <h3 class="text-lg font-semibold text-dashboard-text mb-4">{{ t('jobs.filters') }}</h3>
    
    <div class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-dashboard-muted mb-1">
          {{ t('jobs.search') }}
        </label>
        <div class="relative">
          <input
            :value="filters.searchQuery"
            type="text"
            :placeholder="t('jobs.searchPlaceholder')"
            class="input ps-10"
            @input="handleSearchInput"
            @keydown="handleSearchKeydown"
          />
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            class="h-5 w-5 text-gray-400 absolute start-3 top-1/2 -translate-y-1/2" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
      
      <div>
        <label class="block text-sm font-medium text-dashboard-muted mb-1">
          {{ t('regional.region') }}
        </label>
        <select
          :value="filters.regionId || ''"
          class="input"
          @change="handleRegionChange"
        >
          <option value="">{{ t('regional.allRegions') }}</option>
          <option 
            v-for="region in regionsStore.regionsWithStats" 
            :key="region.id" 
            :value="region.id"
          >
            {{ getRegionName(region) }}
          </option>
        </select>
      </div>
      
      <div>
        <label class="block text-sm font-medium text-dashboard-muted mb-1">
          {{ t('industry.industry') }}
        </label>
        <select
          :value="filters.industryId || ''"
          class="input"
          @change="handleIndustryChange"
        >
          <option value="">{{ t('jobs.allIndustries') }}</option>
          <option 
            v-for="industry in industriesStore.sortedByEmployees" 
            :key="industry.id" 
            :value="industry.id"
          >
            {{ getIndustryName(industry) }}
          </option>
        </select>
      </div>
      
      <div>
        <label class="block text-sm font-medium text-dashboard-muted mb-1">
          {{ t('jobs.workType') }}
        </label>
        <select
          :value="filters.workType || ''"
          class="input"
          @change="handleWorkTypeChange"
        >
          <option value="">{{ t('jobs.allTypes') }}</option>
          <option value="remote">{{ t('jobs.remote') }}</option>
          <option value="hybrid">{{ t('jobs.hybrid') }}</option>
          <option value="onsite">{{ t('jobs.onsite') }}</option>
        </select>
      </div>
      
      <div class="flex gap-2 pt-2">
        <button 
          class="btn btn-primary flex-1"
          @click="$emit('search')"
        >
          {{ t('jobs.search') }}
        </button>
        <button 
          class="btn btn-secondary"
          @click="$emit('clear')"
        >
          {{ t('jobs.clear') }}
        </button>
      </div>
    </div>
  </div>
</template>
