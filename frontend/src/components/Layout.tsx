import { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

interface LayoutProps {
  children: ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth()
  const location = useLocation()

  // Navigation for admin and HR roles - only show working features
  const getNavigation = () => {
    const baseNavigation = [
      { name: 'Dashboard', href: '/', current: location.pathname === '/' },
      { name: 'Employees', href: '/employees', current: location.pathname === '/employees' },
      { name: 'Departments', href: '/departments', current: location.pathname === '/departments' },
    ]

    // Add role-specific navigation (only working features)
    if (user?.role === 'admin') {
      baseNavigation.push(
        { name: 'Settings', href: '/settings', current: location.pathname === '/settings' }
      )
    } else if (user?.role === 'hr') {
      baseNavigation.push(
        { name: 'Recruitment', href: '/recruitment', current: location.pathname === '/recruitment' }
      )
    }

    return baseNavigation
  }

  const navigation = getNavigation()

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav style={{ backgroundColor: '#fff', borderBottom: '1px solid #e5e7eb', padding: '0 20px' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937' }}>HRMS</h1>
            <div style={{ marginLeft: '40px', display: 'flex', gap: '24px' }}>
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  style={{
                    textDecoration: 'none',
                    color: item.current ? '#007bff' : '#6b7280',
                    fontWeight: item.current ? '600' : '400',
                    padding: '8px 0',
                    borderBottom: item.current ? '2px solid #007bff' : '2px solid transparent',
                  }}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ color: '#6b7280' }}>
              Welcome, {user?.firstName} {user?.lastName}
            </span>
            <button
              onClick={logout}
              className="btn btn-secondary"
              style={{ fontSize: '12px', padding: '6px 12px' }}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>
      <main style={{ flex: 1, padding: '24px 0' }}>
        <div className="container">
          {children}
        </div>
      </main>
    </div>
  )
}
