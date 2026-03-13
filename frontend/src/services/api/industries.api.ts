import { isMockMode } from './client'
import * as mockService from '../mock'
import type { Industry, IndustryStats, IndustryWithStats, IndustryBreakdown } from '@/types'

export async function getIndustries(): Promise<Industry[]> {
  if (isMockMode()) {
    return mockService.getIndustries()
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}

export async function getIndustryStats(industryId?: string): Promise<IndustryStats[]> {
  if (isMockMode()) {
    return mockService.getIndustryStats(industryId)
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}

export async function getIndustriesWithStats(search?: string): Promise<IndustryWithStats[]> {
  if (isMockMode()) {
    return mockService.getIndustriesWithStats(search)
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}

export async function getIndustryBreakdown(search?: string): Promise<IndustryBreakdown> {
  if (isMockMode()) {
    return mockService.getIndustryBreakdown(search)
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}
