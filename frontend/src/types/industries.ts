export interface Industry {
  id: string
  nameHe: string
  nameEn: string
  naceCode: string
  parentId?: string
}

export interface IndustryStats {
  industryId: string
  employees: number
  share: number
  growth: number
  avgWage: number
  jobPostings: number
}

export interface IndustryWithStats extends Industry {
  stats: IndustryStats
}

export interface IndustryBreakdown {
  industries: IndustryWithStats[]
  totalEmployees: number
  lastUpdated: string
}
