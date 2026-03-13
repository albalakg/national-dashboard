import { isMockMode } from './client'
import * as mockService from '../mock'
import type { Skill, SkillCategory, SkillsOverview } from '@/types'

export async function getSkillsOverview(): Promise<SkillsOverview> {
  if (isMockMode()) {
    return mockService.getSkillsOverview()
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}

export async function getSkillsByCategory(category: SkillCategory): Promise<Skill[]> {
  if (isMockMode()) {
    return mockService.getSkillsByCategory(category)
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}

export async function getSkillById(id: string): Promise<Skill | null> {
  if (isMockMode()) {
    return mockService.getSkillById(id)
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}

export async function getCategoryDemand(): Promise<{ category: SkillCategory; name: string; nameHe: string; demand: number }[]> {
  if (isMockMode()) {
    return mockService.getCategoryDemand()
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}
