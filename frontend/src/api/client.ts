import axios from 'axios'

// Один HTTP-клиент для всего приложения. Токен выдаёт Backend при входе.
export const api = axios.create({ baseURL: '/api' })
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('sport_token')
  if (token) config.headers.set('Authorization', `Bearer ${token}`)
  return config
})
