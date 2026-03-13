import { isMockMode } from './client'
import * as mockService from '../mock'
import type { Region, RegionStats, RegionWithStats, RegionComparison } from '@/types'

export async function getRegions(): Promise<Region[]> {
  if (isMockMode()) {
    return mockService.getRegions()
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}

export async function getRegionStats(regionId?: string): Promise<RegionStats[]> {
  if (isMockMode()) {
    return mockService.getRegionStats(regionId)
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}

export async function getRegionsWithStats(): Promise<RegionWithStats[]> {
  if (isMockMode()) {
    return mockService.getRegionsWithStats()
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}

export async function getRegionComparison(): Promise<RegionComparison> {
  if (isMockMode()) {
    return mockService.getRegionComparison()
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}
