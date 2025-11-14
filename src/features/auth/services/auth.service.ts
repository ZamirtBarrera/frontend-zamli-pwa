import { api } from '../../../lib/api'

type LoginPayload = {
  email: string
  password: string
}

type LoginResponse = {
  token: string
  user: Record<string, unknown>
}

export const loginRequest = async ({ email, password }: LoginPayload) => {
  const { data } = await api.post<LoginResponse>('/auth/login', {
    email,
    password,
  })

  return data
}


