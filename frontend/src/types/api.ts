export interface ApiResponse<T> {
  data: T
  success: boolean
  error?: string
  timestamp: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface DateRangeParams {
  startDate?: string
  endDate?: string
}

export interface PaginationParams {
  page?: number
  pageSize?: number
}

export interface FilterParams {
  regionId?: string
  industryId?: string
}

export type IndicatorsParams = DateRangeParams & FilterParams

export type RegionsParams = DateRangeParams

export type IndustriesParams = DateRangeParams & PaginationParams & {
  search?: string
}
