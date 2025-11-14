import { Navigate } from 'react-router-dom'
import { ReactNode } from 'react'
import { useAuthStore } from '../store/auth.store'

type ProtectedRouteProps = {
  children: ReactNode
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const token = useAuthStore((state) => state.token)

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return children
}


