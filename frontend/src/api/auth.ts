import { api } from './client'
export interface User { id: number; username: string; role: string }
interface TokenResponse { access_token: string; token_type: string }
export async function registerUser(username: string, password: string) {
  return (await api.post<User>('/auth/register', { username, password })).data
}
export async function loginUser(username: string, password: string): Promise<TokenResponse> {
  return (await api.post<TokenResponse>('/auth/login', { username, password })).data
}
export async function getMe(): Promise<User> {
  return (await api.get<User>('/auth/me')).data
}
