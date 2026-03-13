import { isMockMode } from './client'
import * as mockService from '../mock'
import type { JobFilters, JobsResponse, HotJobsResponse, JobPosting } from '@/types'

export async function getJobs(
  filters: Partial<JobFilters> = {},
  page = 1,
  pageSize = 10
): Promise<JobsResponse> {
  if (isMockMode()) {
    return mockService.getJobs(filters, page, pageSize)
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}

export async function getHotJobs(): Promise<HotJobsResponse> {
  if (isMockMode()) {
    return mockService.getHotJobs()
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}

export async function getJobById(id: string): Promise<JobPosting | null> {
  if (isMockMode()) {
    return mockService.getJobById(id)
  }
  
  // TODO: Implement real API call
  throw new Error('Real API not implemented')
}
