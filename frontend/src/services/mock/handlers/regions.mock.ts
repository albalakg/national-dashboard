import type { Region, RegionStats, RegionWithStats, RegionComparison } from '@/types'
import regionsData from '../data/regions.json'

const MOCK_DELAY_MIN = 200
const MOCK_DELAY_MAX = 500

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function randomDelay(): Promise<void> {
  const ms = Math.floor(Math.random() * (MOCK_DELAY_MAX - MOCK_DELAY_MIN + 1)) + MOCK_DELAY_MIN
  return delay(ms)
}

export async function getRegions(): Promise<Region[]> {
  await randomDelay()
  return regionsData.regions as Region[]
}

export async function getRegionStats(regionId?: string): Promise<RegionStats[]> {
  await randomDelay()
  const stats = regionsData.stats as RegionStats[]
  if (regionId) {
    return stats.filter(s => s.regionId === regionId)
  }
  return stats
}

export async function getRegionsWithStats(): Promise<RegionWithStats[]> {
  await randomDelay()
  const regions = regionsData.regions as Region[]
  const stats = regionsData.stats as RegionStats[]
  
  return regions.map(region => {
    const regionStats = stats.find(s => s.regionId === region.id)
    return {
      ...region,
      stats: regionStats!,
    }
  })
}

export async function getRegionComparison(): Promise<RegionComparison> {
  await randomDelay()
  const regionsWithStats = await getRegionsWithStats()
  
  return {
    regions: regionsWithStats,
    nationalAverage: regionsData.nationalAverage,
  }
}
