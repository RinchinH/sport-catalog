import { api } from './client'
export interface OrderItem { id: number; product_name: string; quantity: number; unit_price: string }
export interface Order {
  id: number; status: string; total_amount: string; created_at: string; items: OrderItem[]
}
export async function getOrders(): Promise<Order[]> {
  return (await api.get<Order[]>('/orders')).data
}
export async function createOrder(productId: number, quantity: number): Promise<Order> {
  return (await api.post<Order>('/orders', { product_id: productId, quantity })).data
}
