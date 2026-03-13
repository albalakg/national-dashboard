import type { JobPosting, HotJob, JobFilters, JobsResponse, HotJobsResponse } from '@/types'
import jobsData from '../data/jobs.json'

const MOCK_DELAY_MIN = 200
const MOCK_DELAY_MAX = 500

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function randomDelay(): Promise<void> {
  const ms = Math.floor(Math.random() * (MOCK_DELAY_MAX - MOCK_DELAY_MIN + 1)) + MOCK_DELAY_MIN
  return delay(ms)
}

export async function getJobs(
  filters: Partial<JobFilters> = {},
  page = 1,
  pageSize = 10
): Promise<JobsResponse> {
  await randomDelay()
  
  let jobs = jobsData.jobs as JobPosting[]
  
  if (filters.regionId) {
    jobs = jobs.filter(job => job.regionId === filters.regionId)
  }
  
  if (filters.industryId) {
    jobs = jobs.filter(job => job.industryId === filters.industryId)
  }
  
  if (filters.workType) {
    jobs = jobs.filter(job => job.workType === filters.workType)
  }
  
  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase()
    jobs = jobs.filter(job => 
      job.title.toLowerCase().includes(query) ||
      job.titleHe.includes(filters.searchQuery!) ||
      job.company.toLowerCase().includes(query) ||
      job.skills.some(skill => skill.toLowerCase().includes(query))
    )
  }
  
  const total = jobs.length
  const start = (page - 1) * pageSize
  const paginatedJobs = jobs.slice(start, start + pageSize)
  
  return {
    jobs: paginatedJobs,
    total,
    page,
    pageSize,
  }
}

export async function getHotJobs(): Promise<HotJobsResponse> {
  await randomDelay()
  
  return {
    hotJobs: jobsData.hotJobs as HotJob[],
    updatedAt: new Date().toISOString(),
  }
}

export async function getJobById(id: string): Promise<JobPosting | null> {
  await randomDelay()
  
  const job = (jobsData.jobs as JobPosting[]).find(j => j.id === id)
  return job || null
}
