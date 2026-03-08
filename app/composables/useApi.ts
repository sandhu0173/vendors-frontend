export function useApi() {
  const config = useRuntimeConfig()
  const { token } = useAuth()

  const api = $fetch.create({
    baseURL: config.public.apiBase,
    credentials: 'include',
    onRequest({ options }) {
      if (token.value) {
        options.headers = {
          ...options.headers,
          Authorization: `Bearer ${token.value}`,
          Accept: 'application/json',
        }
      } else {
        options.headers = {
          ...options.headers,
          Accept: 'application/json',
        }
      }
    },
  })

  return { api }
}

export function useAuth() {
  const token = useCookie<string | null>('auth_token', { maxAge: 60 * 60 * 24 * 7 })
  return { token }
}
