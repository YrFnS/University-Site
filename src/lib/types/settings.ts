export interface Settings {
  key: string
  value: string
}

export interface HeroSlide {
  id: string
  title: string
  subtitle: string | null
  description: string | null
  backgroundImage: string | null
  videoUrl: string | null
  ctaText: string | null
  ctaUrl: string | null
  order: number
  isActive: boolean
}

export interface Statistic {
  id: string
  label: string
  value: string
  icon: string | null
  order: number
  isActive: boolean
}
