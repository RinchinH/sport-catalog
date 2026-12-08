import { api } from './client'
export interface Product { id: number; name: string; price: string; stock: number }
export interface ProductCreate { name: string; price: string; stock: number }
export async function getProducts(): Promise<Product[]> {
  return (await api.get<Product[]>('/products')).data
}
export async function addProduct(data: ProductCreate): Promise<Product> {
  return (await api.post<Product>('/products', data)).data
}
