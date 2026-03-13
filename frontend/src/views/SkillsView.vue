<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useSkillsStore, useUiStore } from '@/stores'
import { PageHeader, LoadingSpinner, ErrorMessage } from '@/components/common'
import { SkillsRadar, SkillTrendCard, SkillsGapAnalysis } from '@/components/skills'

const { t } = useI18n()
const skillsStore = useSkillsStore()
const uiStore = useUiStore()

onMounted(() => {
  skillsStore.fetchSkillsOverview()
})

function handleRetry() {
  skillsStore.clearError()
  skillsStore.fetchSkillsOverview()
}

const radarData = computed(() => 
  skillsStore.categories.map(cat => ({
    category: cat.category,
    name: cat.categoryName,
    nameHe: cat.categoryNameHe,
    value: cat.totalDemand,
  }))
)

const topCategory = computed(() => {
  if (skillsStore.categories.length === 0) return null
  return [...skillsStore.categories].sort((a, b) => b.totalDemand - a.totalDemand)[0]
})

const topGrowingSkill = computed(() => {
  if (skillsStore.topGrowingSkills.length === 0) return null
  return skillsStore.topGrowingSkills[0]
})

const largestGap = computed(() => {
  if (skillsStore.skillsGap.length === 0) return null
  return skillsStore.skillsGap[0]
})

function getCategoryName(cat: { categoryName: string; categoryNameHe: string }) {
  return uiStore.locale === 'he' ? cat.categoryNameHe : cat.categoryName
}

function getSkillName(skill: { name: string; nameHe: string }) {
  return uiStore.locale === 'he' ? skill.nameHe : skill.name
}
</script>

<template>
  <div>
    <PageHeader 
      :title="t('skills.title')" 
      :subtitle="`${skillsStore.totalSkills} ${t('skills.trackedSkills')}`"
    />

    <div v-if="skillsStore.loading && !skillsStore.hasData" class="flex justify-center py-12">
      <LoadingSpinner size="lg" />
    </div>

    <ErrorMessage 
      v-else-if="skillsStore.error" 
      :message="skillsStore.error"
      @retry="handleRetry"
    />

    <template v-else>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div v-if="topCategory" class="kpi-card">
          <p class="kpi-label">{{ t('skills.topCategory') }}</p>
          <p class="kpi-value mt-2">{{ getCategoryName(topCategory) }}</p>
          <p class="text-sm text-dashboard-muted mt-1">{{ topCategory.totalDemand.toLocaleString() }} demand</p>
        </div>
        <div v-if="topGrowingSkill" class="kpi-card">
          <p class="kpi-label">{{ t('skills.fastestGrowing') }}</p>
          <p class="kpi-value mt-2">{{ getSkillName(topGrowingSkill) }}</p>
          <p class="text-sm text-green-600 mt-1">+{{ topGrowingSkill.demandChange.toFixed(1) }}%</p>
        </div>
        <div v-if="largestGap" class="kpi-card">
          <p class="kpi-label">{{ t('skills.largestGap') }}</p>
          <p class="kpi-value mt-2">{{ getSkillName(largestGap.skill) }}</p>
          <p class="text-sm text-orange-600 mt-1">{{ largestGap.gapPercent.toFixed(1) }}% gap</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <SkillsRadar 
          :data="radarData"
          :title="t('skills.demandByCategory')"
          height="380px"
        />
        
        <div class="card">
          <h3 class="text-lg font-semibold text-dashboard-text mb-4">
            {{ t('skills.topGrowing') }}
          </h3>
          <div class="space-y-2">
            <SkillTrendCard
              v-for="(skill, index) in skillsStore.topGrowingSkills.slice(0, 8)"
              :key="skill.id"
              :skill="skill"
              :rank="index + 1"
            />
          </div>
        </div>
      </div>

      <SkillsGapAnalysis
        :data="skillsStore.skillsGap"
        :title="t('skills.supplyVsDemand')"
        height="450px"
      />

      <div class="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <div 
          v-for="category in skillsStore.categories" 
          :key="category.category"
          class="card"
        >
          <h4 class="font-semibold text-dashboard-text mb-3">
            {{ getCategoryName(category) }}
          </h4>
          <div class="space-y-2">
            <div 
              v-for="skill in category.topSkills.slice(0, 5)" 
              :key="skill.id"
              class="flex items-center justify-between text-sm"
            >
              <span class="text-dashboard-muted">{{ getSkillName(skill) }}</span>
              <span 
                class="font-medium"
                :class="skill.trend === 'up' ? 'text-green-600' : skill.trend === 'down' ? 'text-red-600' : 'text-gray-500'"
              >
                {{ skill.demandChange >= 0 ? '+' : '' }}{{ skill.demandChange.toFixed(1) }}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
