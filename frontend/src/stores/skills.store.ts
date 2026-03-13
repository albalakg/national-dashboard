import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Skill, SkillCategory, SkillCategoryData, SkillsGapData } from '@/types'
import * as api from '@/services/api'

export const useSkillsStore = defineStore('skills', () => {
  const categories = ref<SkillCategoryData[]>([])
  const topGrowingSkills = ref<Skill[]>([])
  const skillsGap = ref<SkillsGapData[]>([])
  const categorySkills = ref<Skill[]>([])
  const selectedCategory = ref<SkillCategory | null>(null)
  const totalSkills = ref(0)
  const updatedAt = ref<string | null>(null)
  
  const loading = ref(false)
  const error = ref<string | null>(null)

  const hasData = computed(() => categories.value.length > 0)
  
  const categoryDemandData = computed(() => 
    categories.value.map(cat => ({
      category: cat.category,
      name: cat.categoryName,
      nameHe: cat.categoryNameHe,
      value: cat.totalDemand,
    }))
  )

  async function fetchSkillsOverview() {
    loading.value = true
    error.value = null
    try {
      const overview = await api.getSkillsOverview()
      categories.value = overview.categories
      topGrowingSkills.value = overview.topGrowingSkills
      skillsGap.value = overview.skillsGap
      totalSkills.value = overview.totalSkills
      updatedAt.value = overview.updatedAt
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load skills data'
      console.error('Error fetching skills overview:', e)
    } finally {
      loading.value = false
    }
  }

  async function fetchSkillsByCategory(category: SkillCategory) {
    loading.value = true
    error.value = null
    try {
      selectedCategory.value = category
      categorySkills.value = await api.getSkillsByCategory(category)
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load category skills'
      console.error('Error fetching category skills:', e)
    } finally {
      loading.value = false
    }
  }

  function setSelectedCategory(category: SkillCategory | null) {
    selectedCategory.value = category
  }

  function clearError() {
    error.value = null
  }

  return {
    categories,
    topGrowingSkills,
    skillsGap,
    categorySkills,
    selectedCategory,
    totalSkills,
    updatedAt,
    loading,
    error,
    hasData,
    categoryDemandData,
    fetchSkillsOverview,
    fetchSkillsByCategory,
    setSelectedCategory,
    clearError,
  }
})
