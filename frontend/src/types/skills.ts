export type SkillCategory = 'frontend' | 'backend' | 'devops' | 'data' | 'mobile' | 'security' | 'cloud' | 'other'

export interface Skill {
  id: string
  name: string
  nameHe: string
  category: SkillCategory
  demand: number
  demandChange: number
  supply: number
  supplyChange: number
  trend: 'up' | 'down' | 'stable'
  trendData: { date: string; value: number }[]
}

export interface SkillCategoryData {
  category: SkillCategory
  categoryName: string
  categoryNameHe: string
  totalDemand: number
  topSkills: Skill[]
}

export interface SkillsGapData {
  skill: Skill
  gap: number
  gapPercent: number
}

export interface SkillsOverview {
  totalSkills: number
  categories: SkillCategoryData[]
  topGrowingSkills: Skill[]
  skillsGap: SkillsGapData[]
  updatedAt: string
}
