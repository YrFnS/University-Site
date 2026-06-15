export interface Faculty {
  id: string
  name: string
  slug: string
  coverImage: string | null
  description: string
  deanName: string | null
  deanPhoto: string | null
  deanMessage: string | null
  contactEmail: string | null
  contactPhone: string | null
  website: string | null
  order: number
  isActive: boolean
  departments?: Department[]
  programs?: Program[]
}

export interface Department {
  id: string
  name: string
  slug: string
  description: string
  headName: string | null
  contactEmail: string | null
  facultyId: string
  order: number
  isActive: boolean
  programs?: Program[]
}

export interface Program {
  id: string
  name: string
  slug: string
  degreeType: string
  duration: string | null
  fees: string | null
  requirements: string | null
  description: string
  facultyId: string | null
  departmentId: string | null
  order: number
  isActive: boolean
  faculty?: Faculty
  department?: Department
}

export interface StaffMember {
  id: string
  name: string
  photo: string | null
  position: string
  type: string
  biography: string | null
  email: string | null
  phone: string | null
  order: number
  isActive: boolean
}
