const STORAGE_KEY = 'aegisAuthToken'

/** JWT espelhado do cookie httpOnly quando intermediários não repassam Set-Cookie corretamente. */
export function setSessionToken(token: string | null): void {
  if (typeof window === 'undefined') return
  if (token) sessionStorage.setItem(STORAGE_KEY, token)
  else sessionStorage.removeItem(STORAGE_KEY)
}

export function getSessionToken(): string | null {
  if (typeof window === 'undefined') return null
  return sessionStorage.getItem(STORAGE_KEY)
}

export function authFetchHeaders(): Record<string, string> {
  const t = getSessionToken()
  if (!t) return {}
  return { Authorization: `Bearer ${t}` }
}
