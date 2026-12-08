import { ref } from 'vue'
import { getMe, loginUser, type User } from '../api/auth'

export const user = ref<User | null>(null)
let checked = false
let currentLoad: Promise<void> | null = null

export async function restoreSession(): Promise<void> {
  if (checked) return
  if (currentLoad) return currentLoad
  if (!sessionStorage.getItem('sport_token')) {
    checked = true
    user.value = null
    return
  }
  currentLoad = (async () => {
    try { user.value = await getMe() }
    catch { signOut() }
    finally { checked = true; currentLoad = null }
  })()
  return currentLoad
}

export async function signIn(username: string, password: string) {
  const result = await loginUser(username, password)
  sessionStorage.setItem('sport_token', result.access_token)
  checked = false
  await restoreSession()
  if (!user.value) throw new Error('Не удалось получить профиль пользователя')
}

export function signOut() {
  sessionStorage.removeItem('sport_token')
  user.value = null
  checked = true
}
