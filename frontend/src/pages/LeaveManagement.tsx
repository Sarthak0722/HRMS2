import { useState, useEffect } from 'react'
import { leaveApi } from '../services/api'
// import { useAuth } from '../contexts/AuthContext'

interface LeaveRequest {
  id: string
  employeeName: string
  employeeId: string
  leaveType: string
  startDate: string
  endDate: string
  reason: string
  status: 'pending' | 'approved' | 'rejected'
  submittedAt: string
}

export const LeaveManagement: React.FC = () => {
  // const { user } = useAuth()
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [showModal, setShowModal] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [formData, setFormData] = useState({
    employeeId: '',
    employeeName: '',
    leaveType: '',
    startDate: '',
    endDate: '',
    reason: ''
  })

  useEffect(() => {
    fetchLeaveRequests()
  }, [])

  const fetchLeaveRequests = async () => {
    try {
      setIsLoading(true)
      setError('')
      console.log('Fetching leave requests...')
      const response = await leaveApi.getLeaveRequests(1, 100)
      console.log('Leave requests response:', response.data)
      setLeaveRequests(response.data.data || [])
    } catch (err: any) {
      console.error('Error fetching leave requests:', err)
      setError('Failed to load leave requests. Make sure the HR service is running on port 3002.')
    } finally {
      setIsLoading(false)
    }
  }

  const filteredRequests = selectedStatus === 'all' 
    ? leaveRequests 
    : leaveRequests.filter(req => req.status === selectedStatus)

  const handleStatusChange = async (requestId: string, newStatus: 'approved' | 'rejected') => {
    try {
      await leaveApi.updateLeaveRequest(requestId, {
        status: newStatus,
        approvedBy: 'Current User', // In real app, get from auth context
        comments: `Status changed to ${newStatus}`
      })
      fetchLeaveRequests() // Refresh the list
    } catch (error: any) {
      console.error('Error updating leave request:', error)
      alert(`Error: ${error.response?.data?.error || error.message || 'Failed to update leave request'}`)
    }
  }

  const handleCreateLeaveRequest = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      console.log('Creating leave request:', formData)
      await leaveApi.createLeaveRequest(formData)
      setShowCreateModal(false)
      setFormData({
        employeeId: '',
        employeeName: '',
        leaveType: '',
        startDate: '',
        endDate: '',
        reason: ''
      })
      fetchLeaveRequests()
    } catch (error: any) {
      console.error('Error creating leave request:', error)
      alert(`Error: ${error.response?.data?.error || error.message || 'Failed to create leave request'}`)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return '#28a745'
      case 'rejected':
        return '#dc3545'
      case 'pending':
        return '#ffc107'
      default:
        return '#6c757d'
    }
  }

  const getStatusBadge = (status: string) => {
    return (
      <span
        style={{
          padding: '4px 8px',
          borderRadius: '4px',
          fontSize: '12px',
          fontWeight: '500',
          backgroundColor: getStatusColor(status) + '20',
          color: getStatusColor(status)
        }}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ color: '#1f2937', marginBottom: '8px' }}>Leave Management</h1>
        <p style={{ color: '#6b7280' }}>Manage employee leave requests and approvals.</p>
      </div>

      {error && (
        <div className="error" style={{ marginBottom: '20px' }}>
          {error}
        </div>
      )}

      {/* Filters and Actions */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <label style={{ fontWeight: '500' }}>Filter by Status:</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="form-input"
              style={{ width: '200px' }}
            >
              <option value="all">All Requests</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
            <button
              className="btn btn-primary"
              onClick={() => setShowCreateModal(true)}
            >
              Add Leave Request
            </button>
          </div>
        </div>
      </div>

      {/* Leave Requests Table */}
      <div className="card">
        <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>Leave Requests</h3>
        
        {isLoading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ color: '#6b7280' }}>Loading leave requests...</p>
          </div>
        ) : filteredRequests.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ color: '#6b7280' }}>No leave requests found.</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Leave Type</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Submitted</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRequests.map((request) => (
                  <tr key={request.id}>
                    <td>
                      <div>
                        <div style={{ fontWeight: '500' }}>{request.employeeName}</div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>{request.employeeId}</div>
                      </div>
                    </td>
                    <td>{request.leaveType}</td>
                    <td>{new Date(request.startDate).toLocaleDateString()}</td>
                    <td>{new Date(request.endDate).toLocaleDateString()}</td>
                    <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {request.reason}
                    </td>
                    <td>{getStatusBadge(request.status)}</td>
                    <td>{new Date(request.submittedAt).toLocaleDateString()}</td>
                    <td>
                      {request.status === 'pending' && (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            className="btn btn-primary"
                            style={{ fontSize: '12px', padding: '4px 8px' }}
                            onClick={() => handleStatusChange(request.id, 'approved')}
                          >
                            Approve
                          </button>
                          <button
                            className="btn btn-danger"
                            style={{ fontSize: '12px', padding: '4px 8px' }}
                            onClick={() => handleStatusChange(request.id, 'rejected')}
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal for viewing/adding leave requests */}
      {showModal && (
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3>Leave Request Details</h3>
              <button
                onClick={() => {
                  setShowModal(false)
                  setSelectedRequest(null)
                }}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}
              >
                ×
              </button>
            </div>
            
            {selectedRequest ? (
              <div>
                <div style={{ marginBottom: '16px' }}>
                  <strong>Employee:</strong> {selectedRequest.employeeName} ({selectedRequest.employeeId})
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <strong>Leave Type:</strong> {selectedRequest.leaveType}
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <strong>Dates:</strong> {new Date(selectedRequest.startDate).toLocaleDateString()} - {new Date(selectedRequest.endDate).toLocaleDateString()}
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <strong>Reason:</strong> {selectedRequest.reason}
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <strong>Status:</strong> {getStatusBadge(selectedRequest.status)}
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <strong>Submitted:</strong> {new Date(selectedRequest.submittedAt).toLocaleDateString()}
                </div>
                
                {selectedRequest.status === 'pending' && (
                  <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                    <button
                      className="btn btn-primary"
                      onClick={() => handleStatusChange(selectedRequest.id, 'approved')}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleStatusChange(selectedRequest.id, 'rejected')}
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <p>Add new leave request form would go here...</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Create Leave Request Modal */}
      {showCreateModal && (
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3>Create Leave Request</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleCreateLeaveRequest}>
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
                <label className="form-label">Employee Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.employeeName}
                  onChange={(e) => setFormData({ ...formData, employeeName: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Leave Type</label>
                <select
                  className="form-input"
                  value={formData.leaveType}
                  onChange={(e) => setFormData({ ...formData, leaveType: e.target.value })}
                  required
                >
                  <option value="">Select Leave Type</option>
                  <option value="Annual Leave">Annual Leave</option>
                  <option value="Sick Leave">Sick Leave</option>
                  <option value="Personal Leave">Personal Leave</option>
                  <option value="Maternity Leave">Maternity Leave</option>
                  <option value="Paternity Leave">Paternity Leave</option>
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Start Date</label>
                  <input
                    type="date"
                    className="form-input"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">End Date</label>
                  <input
                    type="date"
                    className="form-input"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Reason</label>
                <textarea
                  className="form-input"
                  rows={3}
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Create Leave Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}