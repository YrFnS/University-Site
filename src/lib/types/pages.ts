export interface Page {
  id: string
  title: string
  slug: string
  description: string | null
  isPublished: boolean
  sections: PageSection[]
}

export interface PageSection {
  id: string
  type: string
  title: string | null
  content: string
  order: number
  isActive: boolean
}

export interface Menu {
  id: string
  name: string
  location: string
  items: MenuItem[]
}

export interface MenuItem {
  id: string
  label: string
  url: string | null
  target: string | null
  icon: string | null
  order: number
  isActive: boolean
  children?: MenuItem[]
}
