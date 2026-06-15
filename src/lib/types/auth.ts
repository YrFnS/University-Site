export interface User {
  id: string
  email: string
  name: string
  avatar: string | null
  roleId: string
  isActive: boolean
  role?: Role
}

export interface Role {
  id: string
  name: string
  description: string | null
  permissions: string
}

export interface DashboardStats {
  faculties: number
  departments: number
  programs: number
  staff: number
  news: number
  events: number
  contactSubmissions: number
  announcements: number
}
