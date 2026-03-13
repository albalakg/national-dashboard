import type { KpiSummary, UnemploymentTrend, UnemploymentData } from '@/types'
import unemploymentData from '../data/unemployment.json'

const MOCK_DELAY_MIN = 200
const MOCK_DELAY_MAX = 500

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function randomDelay(): Promise<void> {
  const ms = Math.floor(Math.random() * (MOCK_DELAY_MAX - MOCK_DELAY_MIN + 1)) + MOCK_DELAY_MIN
  return delay(ms)
}

export async function getKpiSummary(): Promise<KpiSummary> {
  await randomDelay()
  return unemploymentData.summary as KpiSummary
}

export async function getUnemploymentTrend(): Promise<UnemploymentTrend> {
  await randomDelay()
  return unemploymentData.trend as UnemploymentTrend
}

export async function getUnemploymentByRegion(regionId?: string): Promise<UnemploymentData[]> {
  await randomDelay()
  const data = unemploymentData.byRegion as UnemploymentData[]
  if (regionId) {
    return data.filter(d => d.regionId === regionId)
  }
  return data
}
