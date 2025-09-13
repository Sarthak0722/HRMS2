import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '../contexts/AuthContext'
import { LoginRequest } from 'shared'

const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type LoginFormData = z.infer<typeof loginSchema>

export const Login: React.FC = () => {
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      setIsLoading(true)
      setError('')
      console.log('Login form submitted with:', data)
      
      const { user } = await login(data as LoginRequest)
      console.log('Login successful, user:', user)
      console.log('Navigating to dashboard...')
      
      // Redirect to dashboard for both admin and HR
      navigate('/')
    } catch (err: any) {
      console.error('Login failed:', err)
      setError(err.response?.data?.error || 'Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div className="card" style={{ width: '400px', maxWidth: '90vw' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '24px', color: '#1f2937' }}>
          HRMS Login
        </h2>
        
        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              {...register('email')}
              type="email"
              className="form-input"
              placeholder="Enter your email"
            />
            {errors.email && (
              <div style={{ color: '#dc3545', fontSize: '12px', marginTop: '4px' }}>
                {errors.email.message}
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              {...register('password')}
              type="password"
              className="form-input"
              placeholder="Enter your password"
            />
            {errors.password && (
              <div style={{ color: '#dc3545', fontSize: '12px', marginTop: '4px' }}>
                {errors.password.message}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '8px' }}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '16px', color: '#6b7280' }}>
          <p>Don't have an account? <Link to="/register" style={{ color: '#667eea', textDecoration: 'none' }}>Register here</Link></p>
          <hr style={{ margin: '16px 0' }} />
          <p>Demo credentials:</p>
          <p>Email: admin@hrms.com</p>
          <p>Password: password123</p>
        </div>
      </div>
    </div>
  )
}
