import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, LoginRequest, RegisterRequest } from 'shared'
import { authApi } from '../services/api'
import { safeGetItem, safeSetItem, safeParseJSON, clearAuthData } from '../utils/storage'

interface AuthContextType {
  user: User | null
  token: string | null
  login: (credentials: LoginRequest) => Promise<{ user: User; token: string }>
  register: (userData: RegisterRequest) => Promise<{ user: User; token: string }>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedToken = safeGetItem('token')
    const storedUserString = safeGetItem('user')
    const storedUser = safeParseJSON<User>(storedUserString)

    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(storedUser)
    } else {
      // Clear any corrupted data
      clearAuthData()
    }
    setIsLoading(false)
  }, [])

  const login = async (credentials: LoginRequest) => {
    try {
      console.log('Attempting login with:', credentials.email)
      const response = await authApi.login(credentials)
      console.log('Login response:', response.data)
      
      // Handle the API response structure: {success: true, data: {user, token}, message: '...'}
      const responseData = (response.data as any).data || response.data
      console.log('Response data:', responseData)
      const { user, token } = responseData
      console.log('User data:', user)
      console.log('Token:', token)

      setUser(user)
      setToken(token)
      safeSetItem('token', token)
      safeSetItem('user', JSON.stringify(user))
      
      console.log('User set in context:', user)
      console.log('Token set in context:', token)
      
      // Return user data for navigation logic
      return { user, token }
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  }

  const register = async (userData: RegisterRequest) => {
    try {
      const response = await authApi.register(userData)
      
      // Handle the API response structure: {success: true, data: {user, token}, message: '...'}
      const responseData = (response.data as any).data || response.data
      const { user, token } = responseData

      setUser(user)
      setToken(token)
      safeSetItem('token', token)
      safeSetItem('user', JSON.stringify(user))
      
      // Return user data for navigation logic
      return { user, token }
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    clearAuthData()
  }

  const value = {
    user,
    token,
    login,
    register,
    logout,
    isLoading
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
