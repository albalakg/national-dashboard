export interface Region {
  id: string
  nameHe: string
  nameEn: string
  code: string
  coordinates: {
    lat: number
    lng: number
  }
}

export interface RegionStats {
  regionId: string
  unemployment: number
  unemploymentChange: number
  jobPostings: number
  jobPostingsChange: number
  population: number
  participationRate: number
}

export interface RegionWithStats extends Region {
  stats: RegionStats
}

export interface RegionComparison {
  regions: RegionWithStats[]
  nationalAverage: {
    unemployment: number
    jobPostings: number
    participationRate: number
  }
}
