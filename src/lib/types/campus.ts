export interface CampusLocation {
  id: string
  name: string
  address: string
  phone: string | null
  email: string | null
  order: number
  isActive: boolean
}

export interface Career {
  id: string
  title: string
  slug: string
  description: string
  requirements: string | null
  location: string | null
  type: string
  department: string | null
  applicationUrl: string | null
  deadline: string | null
  isPublished: boolean
}

export interface ResearchCenter {
  id: string
  name: string
  slug: string
  description: string
  directorName: string | null
  contactEmail: string | null
  isActive: boolean
  publications?: Publication[]
}

export interface Publication {
  id: string
  title: string
  authors: string
  abstract: string | null
  type: string
  journal: string | null
  year: number
  doi: string | null
}
