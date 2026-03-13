import type { Skill, SkillCategory, SkillCategoryData, SkillsGapData, SkillsOverview } from '@/types'
import skillsData from '../data/skills.json'

const MOCK_DELAY_MIN = 200
const MOCK_DELAY_MAX = 500

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function randomDelay(): Promise<void> {
  const ms = Math.floor(Math.random() * (MOCK_DELAY_MAX - MOCK_DELAY_MIN + 1)) + MOCK_DELAY_MIN
  return delay(ms)
}

export async function getSkillsOverview(): Promise<SkillsOverview> {
  await randomDelay()
  
  const skills = skillsData.skills as Skill[]
  const categories = skillsData.categories as SkillCategoryData[]
  
  const categoriesWithTopSkills: SkillCategoryData[] = categories.map(cat => ({
    ...cat,
    topSkills: skills
      .filter(s => s.category === cat.category)
      .sort((a, b) => b.demand - a.demand)
      .slice(0, 5),
  }))
  
  const topGrowingSkills = [...skills]
    .sort((a, b) => b.demandChange - a.demandChange)
    .slice(0, 10)
  
  const skillsGap: SkillsGapData[] = skills
    .filter(s => s.demand > s.supply)
    .map(skill => ({
      skill,
      gap: skill.demand - skill.supply,
      gapPercent: ((skill.demand - skill.supply) / skill.demand) * 100,
    }))
    .sort((a, b) => b.gapPercent - a.gapPercent)
    .slice(0, 10)
  
  return {
    totalSkills: skillsData.overview.totalSkills,
    categories: categoriesWithTopSkills,
    topGrowingSkills,
    skillsGap,
    updatedAt: skillsData.overview.updatedAt,
  }
}

export async function getSkillsByCategory(category: SkillCategory): Promise<Skill[]> {
  await randomDelay()
  
  const skills = skillsData.skills as Skill[]
  return skills.filter(s => s.category === category)
}

export async function getSkillById(id: string): Promise<Skill | null> {
  await randomDelay()
  
  const skill = (skillsData.skills as Skill[]).find(s => s.id === id)
  return skill || null
}

export async function getCategoryDemand(): Promise<{ category: SkillCategory; name: string; nameHe: string; demand: number }[]> {
  await randomDelay()
  
  return skillsData.categories.map(cat => ({
    category: cat.category as SkillCategory,
    name: cat.categoryName,
    nameHe: cat.categoryNameHe,
    demand: cat.totalDemand,
  }))
}
