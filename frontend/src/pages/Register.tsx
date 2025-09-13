import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '../contexts/AuthContext'
import { RegisterRequest } from 'shared'

const registerSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  role: z.enum(['admin', 'hr'], {
    required_error: 'Please select a role',
  }),
})

type RegisterFormData = z.infer<typeof registerSchema>

export const Register: React.FC = () => {
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setIsLoading(true)
      setError('')
      await registerUser(data as RegisterRequest)
      
      // Redirect to dashboard for both admin and HR
      navigate('/')
    } catch (err: any) {
      setError(err.response?.data?.error || 'Registration failed')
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
      <div className="card" style={{ width: '450px', maxWidth: '90vw' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '24px', color: '#1f2937' }}>
          HRMS Registration
        </h2>
        
        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">First Name</label>
              <input
                {...register('firstName')}
                type="text"
                className="form-input"
                placeholder="First name"
              />
              {errors.firstName && (
                <div style={{ color: '#dc3545', fontSize: '12px', marginTop: '4px' }}>
                  {errors.firstName.message}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Last Name</label>
              <input
                {...register('lastName')}
                type="text"
                className="form-input"
                placeholder="Last name"
              />
              {errors.lastName && (
                <div style={{ color: '#dc3545', fontSize: '12px', marginTop: '4px' }}>
                  {errors.lastName.message}
                </div>
              )}
            </div>
          </div>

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

          <div className="form-group">
            <label className="form-label">Role</label>
            <select
              {...register('role')}
              className="form-input"
            >
              <option value="">Select a role</option>
              <option value="admin">Admin</option>
              <option value="hr">HR</option>
            </select>
            {errors.role && (
              <div style={{ color: '#dc3545', fontSize: '12px', marginTop: '4px' }}>
                {errors.role.message}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '8px' }}
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '16px', color: '#6b7280' }}>
          <p>Already have an account? <Link to="/login" style={{ color: '#667eea', textDecoration: 'none' }}>Login here</Link></p>
        </div>
      </div>
    </div>
  )
}
