import { isMockMode } from './client'
import * as mockService from '../mock'
import type { KpiSummary, UnemploymentTrend, UnemploymentData } from '@/types'

export async function getKpiSummary(): Promise<KpiSummary> {
  if (isMockMode()) {
    return mockService.getKpiSummary()
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}

export async function getUnemploymentTrend(): Promise<UnemploymentTrend> {
  if (isMockMode()) {
    return mockService.getUnemploymentTrend()
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}

export async function getUnemploymentByRegion(regionId?: string): Promise<UnemploymentData[]> {
  if (isMockMode()) {
    return mockService.getUnemploymentByRegion(regionId)
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}
