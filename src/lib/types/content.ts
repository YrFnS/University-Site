export interface NewsCategory {
  id: string
  name: string
  slug: string
  color: string | null
}

export interface News {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  coverImage: string | null
  isFeatured: boolean
  isPublished: boolean
  publishedAt: string | null
  categoryId: string | null
  tags: string | null
  views: number
  category?: NewsCategory
}

export interface EventLocation {
  id: string
  name: string
  address: string | null
}

export interface Event {
  id: string
  title: string
  slug: string
  description: string
  coverImage: string | null
  startDate: string
  endDate: string | null
  locationId: string | null
  registrationUrl: string | null
  isFeatured: boolean
  isPublished: boolean
  location?: EventLocation
}

export interface Announcement {
  id: string
  title: string
  content: string
  type: string
  isPinned: boolean
  startDate: string
  endDate: string | null
  isActive: boolean
}

export interface Testimonial {
  id: string
  name: string
  position: string | null
  photo: string | null
  content: string
  rating: number
  order: number
  isActive: boolean
}

export interface Partner {
  id: string
  name: string
  logo: string
  website: string | null
  order: number
  isActive: boolean
}
