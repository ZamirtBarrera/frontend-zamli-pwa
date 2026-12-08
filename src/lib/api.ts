import axios from 'axios'
import { useAuthStore } from '../store/auth.store'

export const api = axios.create({
  baseURL: 'http://localhost:3000/api',
})

// Interceptor de Request: Añade automáticamente el token JWT a todas las peticiones
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
    // Depuración: verificar que el token se está enviando
    console.log('Enviando token:', token.substring(0, 20) + '...')
  } else {
    console.warn('No hay token disponible para la petición')
  }
  return config
})

// Interceptor de Response: Maneja errores 401 (Unauthorized)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('Error 401: No autorizado. Limpiando sesión...')
      useAuthStore.getState().logout()
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)


