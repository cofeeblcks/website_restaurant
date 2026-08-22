import api from '@/lib/api/client'
import type {
  ApiResponse,
  Category,
  Company,
  Galery,
  Product,
} from '@/lib/api/types'

export async function getCompany(): Promise<Company> {
  const { data } = await api.get<ApiResponse<Company>>('/company')
  return data.data as Company
}

export async function getCategories(): Promise<Category[]> {
  const { data } = await api.get<ApiResponse<Category[]>>('/categories')
  return data.data ?? []
}

export async function getProducts(categoryId?: number): Promise<Product[]> {
  const { data } = await api.get<ApiResponse<Product[]>>('/products', {
    params: categoryId ? { categoryId } : undefined,
  })
  return data.data ?? []
}

export async function getGaleries(): Promise<Galery[]> {
  const { data } = await api.get<ApiResponse<Galery[]>>('/galeries')
  return data.data ?? []
}
