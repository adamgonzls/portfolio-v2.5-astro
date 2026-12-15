export interface Job {
  companyName: string
  companyLocation: string
  timeEmployed: string
  jobTitle: string
  technologyUsed: string[]
  roleOverview: string
  responsibilities: string[]
}

export interface WorkHistory {
  experience: {
    jobs: Job[]
  }
}
