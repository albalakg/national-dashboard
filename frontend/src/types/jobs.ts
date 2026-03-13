export type WorkType = 'remote' | 'hybrid' | 'onsite'

export interface JobPosting {
  id: string
  title: string
  titleHe: string
  company: string
  location: string
  locationHe: string
  regionId: string
  industryId: string
  salaryMin: number
  salaryMax: number
  workType: WorkType
  postedDate: string
  description: string
  descriptionHe: string
  skills: string[]
  url?: string
}

export interface HotJob {
  id: string
  occupation: string
  occupationHe: string
  demandGrowth: number
  openPositions: number
  avgSalary: number
  trend: 'up' | 'down' | 'stable'
}

export interface JobFilters {
  regionId: string | null
  industryId: string | null
  workType: WorkType | null
  searchQuery: string
}

export interface JobsResponse {
  jobs: JobPosting[]
  total: number
  page: number
  pageSize: number
}

export interface HotJobsResponse {
  hotJobs: HotJob[]
  updatedAt: string
}
