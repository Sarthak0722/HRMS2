import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

interface ProtectedRouteProps {
  children: ReactNode
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, isLoading } = useAuth()

  console.log('ProtectedRoute - isLoading:', isLoading, 'user:', user)

  if (isLoading) {
    console.log('ProtectedRoute - showing loading...')
    return <div className="loading">Loading...</div>
  }

  if (!user) {
    console.log('ProtectedRoute - no user, redirecting to login')
    return <Navigate to="/login" replace />
  }

  console.log('ProtectedRoute - user authenticated, rendering children')
  return <>{children}</>
}
