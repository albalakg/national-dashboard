export interface UnemploymentData {
  date: string
  rate: number
  change: number
  regionId?: string
}

export interface JobPostingsData {
  date: string
  count: number
  change: number
  regionId?: string
  industryId?: string
}

export interface ParticipationData {
  date: string
  rate: number
  change: number
  regionId?: string
}

export interface WageData {
  date: string
  average: number
  median: number
  change: number
  regionId?: string
  industryId?: string
}

export interface KpiSummary {
  unemployment: {
    value: number
    change: number
    trend: 'up' | 'down' | 'stable'
  }
  jobPostings: {
    value: number
    change: number
    trend: 'up' | 'down' | 'stable'
  }
  participation: {
    value: number
    change: number
    trend: 'up' | 'down' | 'stable'
  }
  avgWage: {
    value: number
    change: number
    trend: 'up' | 'down' | 'stable'
  }
}

export interface TimeSeriesPoint {
  date: string
  value: number
}

export interface UnemploymentTrend {
  data: TimeSeriesPoint[]
  periodStart: string
  periodEnd: string
}
