
import api from '../../../services/api'
import type { Product, ProductResponse } from '../types/product.types'

export const getProducts = async (): Promise<ProductResponse> => {
  const response = await api.get<ProductResponse>('/products?limit=20')
  return response.data
}

export const getProductById = async (id: number): Promise<Product> => {
  const response = await api.get<Product>(`/products/${id}`)
  return response.data
}
