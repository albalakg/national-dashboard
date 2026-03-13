import type { Industry, IndustryStats, IndustryWithStats, IndustryBreakdown } from '@/types'
import industriesData from '../data/industries.json'

const MOCK_DELAY_MIN = 200
const MOCK_DELAY_MAX = 500

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function randomDelay(): Promise<void> {
  const ms = Math.floor(Math.random() * (MOCK_DELAY_MAX - MOCK_DELAY_MIN + 1)) + MOCK_DELAY_MIN
  return delay(ms)
}

export async function getIndustries(): Promise<Industry[]> {
  await randomDelay()
  return industriesData.industries as Industry[]
}

export async function getIndustryStats(industryId?: string): Promise<IndustryStats[]> {
  await randomDelay()
  const stats = industriesData.stats as IndustryStats[]
  if (industryId) {
    return stats.filter(s => s.industryId === industryId)
  }
  return stats
}

export async function getIndustriesWithStats(search?: string): Promise<IndustryWithStats[]> {
  await randomDelay()
  const industries = industriesData.industries as Industry[]
  const stats = industriesData.stats as IndustryStats[]
  
  let filteredIndustries = industries
  if (search) {
    const searchLower = search.toLowerCase()
    filteredIndustries = industries.filter(
      i => i.nameHe.includes(search) || i.nameEn.toLowerCase().includes(searchLower)
    )
  }
  
  return filteredIndustries.map(industry => {
    const industryStats = stats.find(s => s.industryId === industry.id)
    return {
      ...industry,
      stats: industryStats!,
    }
  })
}

export async function getIndustryBreakdown(search?: string): Promise<IndustryBreakdown> {
  await randomDelay()
  const industriesWithStats = await getIndustriesWithStats(search)
  
  return {
    industries: industriesWithStats,
    totalEmployees: industriesData.totalEmployees,
    lastUpdated: industriesData.lastUpdated,
  }
}
