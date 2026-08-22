export interface ApiResponse<T> {
  status: 'success' | 'error'
  message?: string
  data?: T
  meta?: Record<string, unknown>
  errors?: Record<string, string[]>
}

export interface Coordinate {
  id: number
  latitude: string
  longitude: string
  companyId: number
}

export interface LinkItem {
  id: number
  username: string | null
  link: string
  icon: string | null
  companyId: number
}

export interface Schedule {
  id: number
  dayOfWeek: number
  opensAt: string | null
  closesAt: string | null
  isClosed: boolean
  companyId: number
}

export interface CompanyHeroBackground {
  id: number
  image: string | null
  companyId: number
  sortOrder?: number
}

export interface Company {
  id: number
  name: string
  slogan: string | null
  description: string | null
  address: string | null
  phone: string | null
  email: string | null
  logo: string | null
  heroBackground: string | null
  heroBackgrounds?: CompanyHeroBackground[]
  accentColor?: string | null
  coordinates?: Coordinate[]
  links?: LinkItem[]
  schedules?: Schedule[]
}

export interface Category {
  id: number
  name: string
}

export interface Product {
  id: number
  name: string
  description: string | null
  valueCost: number | string | null | null
  image: string | null
  categoryId: number
  category?: Category
}

export interface GaleryImage {
  id: number
  image: string | null
  galeryId: number
}

export interface Galery {
  id: number
  description: string | null
  companyId: number
  galeryImages?: GaleryImage[]
  createdAt?: string
  updatedAt?: string
}
