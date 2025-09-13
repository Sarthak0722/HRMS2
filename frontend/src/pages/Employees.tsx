import { useState, useEffect } from 'react'
import { employeeApi } from '../services/api'
import { Employee, EmployeeStatus } from 'shared'

export const Employees: React.FC = () => {
  const [page] = useState(1)
  const [showForm, setShowForm] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const [employees, setEmployees] = useState<Employee[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchEmployees()
  }, [page])

  const fetchEmployees = async () => {
    try {
      setIsLoading(true)
      setError('')
      console.log('Fetching employees...')
      const response = await employeeApi.getEmployees(page, 10)
      console.log('Employees response:', response.data)
      setEmployees(response.data.data || [])
    } catch (err: any) {
      console.error('Error fetching employees:', err)
      setError('Failed to load employees. Make sure the employee service is running on port 3003.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await employeeApi.deleteEmployee(id)
        fetchEmployees()
      } catch (error) {
        console.error('Delete failed:', error)
        setError('Failed to delete employee')
      }
    }
  }

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee)
    setShowForm(true)
  }

  if (isLoading) return <div className="loading">Loading employees...</div>
  if (error) return <div className="error">{error}</div>

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ color: '#1f2937' }}>Employees</h1>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingEmployee(null)
            setShowForm(true)
          }}
        >
          Add Employee
        </button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Department</th>
              <th>Position</th>
              <th>Salary</th>
              <th>Status</th>
              <th>Hire Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.employeeId}</td>
                <td>{employee.department}</td>
                <td>{employee.position}</td>
                <td>${employee.salary.toLocaleString()}</td>
                <td>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '500',
                    backgroundColor: employee.status === 'active' ? '#d4edda' : '#f8d7da',
                    color: employee.status === 'active' ? '#155724' : '#721c24'
                  }}>
                    {employee.status}
                  </span>
                </td>
                <td>{new Date(employee.hireDate).toLocaleDateString()}</td>
                <td>
                  <button
                    className="btn btn-secondary"
                    style={{ marginRight: '8px', fontSize: '12px', padding: '4px 8px' }}
                    onClick={() => handleEdit(employee)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    style={{ fontSize: '12px', padding: '4px 8px' }}
                    onClick={() => handleDelete(employee.id)}
                    disabled={isLoading}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination can be added later when we have more data */}
      </div>

      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          onClose={() => {
            setShowForm(false)
            setEditingEmployee(null)
          }}
        />
      )}
    </div>
  )
}

interface EmployeeFormProps {
  employee?: Employee | null
  onClose: () => void
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ employee, onClose }) => {
  const [formData, setFormData] = useState({
    userId: employee?.userId || `user_${Date.now()}`, // Generate a simple user ID for now
    employeeId: employee?.employeeId || '',
    department: employee?.department || '',
    position: employee?.position || '',
    salary: employee?.salary || 0,
    hireDate: employee?.hireDate ? new Date(employee.hireDate).toISOString().split('T')[0] : '',
    status: employee?.status || 'active' as EmployeeStatus,
    managerId: employee?.managerId || ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setIsSubmitting(true)
      console.log('Submitting employee data:', formData)
      
      if (employee) {
        await employeeApi.updateEmployee(employee.id, {
          ...formData,
          hireDate: new Date(formData.hireDate)
        })
      } else {
        await employeeApi.createEmployee({
          ...formData,
          hireDate: new Date(formData.hireDate)
        } as any)
      }
      onClose()
      // Refresh the parent component
      window.location.reload()
    } catch (error: any) {
      console.error('Form submission failed:', error)
      alert(`Error: ${error.response?.data?.error || error.message || 'Failed to save employee'}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div className="card" style={{ width: '500px', maxWidth: '90vw', maxHeight: '90vh', overflow: 'auto' }}>
        <h3 style={{ marginBottom: '24px', color: '#1f2937' }}>
          {employee ? 'Edit Employee' : 'Add Employee'}
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">User ID</label>
            <input
              type="text"
              className="form-input"
              value={formData.userId}
              onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Employee ID</label>
            <input
              type="text"
              className="form-input"
              value={formData.employeeId}
              onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Department</label>
            <input
              type="text"
              className="form-input"
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Position</label>
            <input
              type="text"
              className="form-input"
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Salary</label>
            <input
              type="number"
              className="form-input"
              value={formData.salary}
              onChange={(e) => setFormData({ ...formData, salary: parseFloat(e.target.value) })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Hire Date</label>
            <input
              type="date"
              className="form-input"
              value={formData.hireDate}
              onChange={(e) => setFormData({ ...formData, hireDate: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              className="form-input"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as EmployeeStatus })}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="terminated">Terminated</option>
              <option value="on_leave">On Leave</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Manager ID (Optional)</label>
            <input
              type="text"
              className="form-input"
              value={formData.managerId}
              onChange={(e) => setFormData({ ...formData, managerId: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
