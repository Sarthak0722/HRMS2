import { useAuth } from '../contexts/AuthContext'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { employeeApi, departmentApi, leaveApi } from '../services/api'

interface DashboardStats {
  totalEmployees: number
  totalDepartments: number
  activeEmployees: number
  onLeaveEmployees: number
  pendingLeaveRequests: number
  approvedLeaveRequests: number
}

export const Dashboard: React.FC = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState<DashboardStats>({
    totalEmployees: 0,
    totalDepartments: 0,
    activeEmployees: 0,
    onLeaveEmployees: 0,
    pendingLeaveRequests: 0,
    approvedLeaveRequests: 0
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true)
        setError('')
        
        console.log('Fetching dashboard data...')
        
        // Fetch employees, departments, and leave requests data
        const [employeesResponse, departmentsResponse, leaveResponse] = await Promise.all([
          employeeApi.getEmployees(1, 1000), // Get all employees
          departmentApi.getDepartments(1, 1000), // Get all departments
          leaveApi.getLeaveRequests(1, 1000) // Get all leave requests
        ])

        console.log('Employees response:', employeesResponse.data)
        console.log('Departments response:', departmentsResponse.data)
        console.log('Leave requests response:', leaveResponse.data)

        const employees = employeesResponse.data.data || []
        const departments = departmentsResponse.data.data || []
        const leaveRequests = leaveResponse.data.data || []

        // Calculate stats
        const totalEmployees = employees.length
        const totalDepartments = departments.length
        const activeEmployees = employees.filter((emp: any) => emp.status === 'active').length
        const onLeaveEmployees = employees.filter((emp: any) => emp.status === 'on_leave').length
        const pendingLeaveRequests = leaveRequests.filter((req: any) => req.status === 'pending').length
        const approvedLeaveRequests = leaveRequests.filter((req: any) => req.status === 'approved').length

        setStats({
          totalEmployees,
          totalDepartments,
          activeEmployees,
          onLeaveEmployees,
          pendingLeaveRequests,
          approvedLeaveRequests
        })
      } catch (err: any) {
        console.error('Error fetching dashboard data:', err)
        setError('Failed to load dashboard data. Make sure all services are running.')
        // Set fallback data
        setStats({
          totalEmployees: 0,
          totalDepartments: 0,
          activeEmployees: 0,
          onLeaveEmployees: 0,
          pendingLeaveRequests: 0,
          approvedLeaveRequests: 0
        })
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const statsCards = [
    {
      title: 'Total Employees',
      value: stats.totalEmployees.toString(),
      color: '#007bff'
    },
    {
      title: 'Total Departments',
      value: stats.totalDepartments.toString(),
      color: '#28a745'
    },
    {
      title: 'Active Employees',
      value: stats.activeEmployees.toString(),
      color: '#17a2b8'
    },
    {
      title: 'On Leave',
      value: stats.onLeaveEmployees.toString(),
      color: '#ffc107'
    },
    {
      title: 'Pending Leave Requests',
      value: stats.pendingLeaveRequests.toString(),
      color: '#f97316'
    },
    {
      title: 'Approved Leave Requests',
      value: stats.approvedLeaveRequests.toString(),
      color: '#22c55e'
    }
  ]

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ color: '#1f2937', marginBottom: '8px' }}>Welcome back, {user?.firstName}!</h1>
        <p style={{ color: '#6b7280' }}>Here's what's happening in your HRMS today.</p>
      </div>

      {error && (
        <div style={{ 
          backgroundColor: '#fef2f2', 
          border: '1px solid #fecaca', 
          color: '#dc2626', 
          padding: '12px', 
          borderRadius: '6px', 
          marginBottom: '24px' 
        }}>
          {error}
        </div>
      )}
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        {isLoading ? (
          // Loading skeleton
          Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="card" style={{ textAlign: 'center' }}>
              <div style={{ 
                height: '32px', 
                backgroundColor: '#f3f4f6', 
                borderRadius: '4px', 
                marginBottom: '8px',
                animation: 'pulse 2s infinite'
              }}></div>
              <div style={{ 
                height: '14px', 
                backgroundColor: '#f3f4f6', 
                borderRadius: '4px',
                animation: 'pulse 2s infinite'
              }}></div>
            </div>
          ))
        ) : (
          statsCards.map((stat, index) => (
            <div key={index} className="card" style={{ textAlign: 'center' }}>
              <h3 style={{ color: stat.color, fontSize: '32px', marginBottom: '8px' }}>
                {stat.value}
              </h3>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>{stat.title}</p>
            </div>
          ))
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button 
              className="btn btn-primary" 
              style={{ width: '100%', textAlign: 'left' }}
              onClick={() => navigate('/employees')}
            >
              Add New Employee
            </button>
            <button 
              className="btn btn-secondary" 
              style={{ width: '100%', textAlign: 'left' }}
              onClick={() => navigate('/leave-management')}
            >
              View Leave Requests
            </button>
            <button 
              className="btn btn-secondary" 
              style={{ width: '100%', textAlign: 'left' }}
              onClick={() => navigate('/reports')}
            >
              Generate Reports
            </button>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>System Overview</h3>
          <div>
            <div style={{ padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
              <p style={{ fontWeight: '500', color: '#1f2937' }}>Total Employees</p>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>{stats.totalEmployees} employees across {stats.totalDepartments} departments</p>
            </div>
            <div style={{ padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
              <p style={{ fontWeight: '500', color: '#1f2937' }}>Leave Management</p>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>{stats.pendingLeaveRequests} pending requests, {stats.approvedLeaveRequests} approved this period</p>
            </div>
            <div style={{ padding: '12px 0' }}>
              <p style={{ fontWeight: '500', color: '#1f2937' }}>Employee Status</p>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>{stats.activeEmployees} active, {stats.onLeaveEmployees} currently on leave</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
