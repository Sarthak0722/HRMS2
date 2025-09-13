import { useState, useEffect } from 'react'
// import { useAuth } from '../contexts/AuthContext'

interface ReportData {
  id: string
  name: string
  type: string
  generatedAt: string
  status: 'completed' | 'processing' | 'failed'
}

export const Reports: React.FC = () => {
  // const { user } = useAuth()
  const [reports, setReports] = useState<ReportData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedReportType, setSelectedReportType] = useState('')

  // Mock data for demonstration
  const mockReports: ReportData[] = [
    {
      id: '1',
      name: 'Employee Directory Report',
      type: 'employee_directory',
      generatedAt: '2024-01-15T10:30:00Z',
      status: 'completed'
    },
    {
      id: '2',
      name: 'Leave Summary Report',
      type: 'leave_summary',
      generatedAt: '2024-01-14T14:20:00Z',
      status: 'completed'
    },
    {
      id: '3',
      name: 'Department Performance Report',
      type: 'department_performance',
      generatedAt: '2024-01-13T09:15:00Z',
      status: 'completed'
    },
    {
      id: '4',
      name: 'Payroll Summary Report',
      type: 'payroll_summary',
      generatedAt: '2024-01-12T16:45:00Z',
      status: 'processing'
    }
  ]

  const reportTypes = [
    { value: 'employee_directory', label: 'Employee Directory' },
    { value: 'leave_summary', label: 'Leave Summary' },
    { value: 'department_performance', label: 'Department Performance' },
    { value: 'payroll_summary', label: 'Payroll Summary' },
    { value: 'attendance_report', label: 'Attendance Report' },
    { value: 'recruitment_report', label: 'Recruitment Report' }
  ]

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setReports(mockReports)
      setIsLoading(false)
    }, 1000)
  }, [])

  const handleGenerateReport = () => {
    if (!selectedReportType) return

    const newReport: ReportData = {
      id: Date.now().toString(),
      name: reportTypes.find(r => r.value === selectedReportType)?.label || 'Custom Report',
      type: selectedReportType,
      generatedAt: new Date().toISOString(),
      status: 'processing'
    }

    setReports(prev => [newReport, ...prev])

    // Simulate processing
    setTimeout(() => {
      setReports(prev => 
        prev.map(r => 
          r.id === newReport.id ? { ...r, status: 'completed' } : r
        )
      )
    }, 3000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#28a745'
      case 'processing':
        return '#ffc107'
      case 'failed':
        return '#dc3545'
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
        <h1 style={{ color: '#1f2937', marginBottom: '8px' }}>Reports</h1>
        <p style={{ color: '#6b7280' }}>Generate and manage HR reports and analytics.</p>
      </div>

      {/* Generate Report Section */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>Generate New Report</h3>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'end' }}>
          <div style={{ flex: 1 }}>
            <label className="form-label">Report Type</label>
            <select
              value={selectedReportType}
              onChange={(e) => setSelectedReportType(e.target.value)}
              className="form-input"
            >
              <option value="">Select a report type</option>
              {reportTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
          <button
            className="btn btn-primary"
            onClick={handleGenerateReport}
            disabled={!selectedReportType}
          >
            Generate Report
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <h3 style={{ color: '#007bff', fontSize: '32px', marginBottom: '8px' }}>
            {reports.length}
          </h3>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>Total Reports</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <h3 style={{ color: '#28a745', fontSize: '32px', marginBottom: '8px' }}>
            {reports.filter(r => r.status === 'completed').length}
          </h3>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>Completed</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <h3 style={{ color: '#ffc107', fontSize: '32px', marginBottom: '8px' }}>
            {reports.filter(r => r.status === 'processing').length}
          </h3>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>Processing</p>
        </div>
      </div>

      {/* Reports List */}
      <div className="card">
        <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>Recent Reports</h3>
        
        {isLoading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ color: '#6b7280' }}>Loading reports...</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Report Name</th>
                  <th>Type</th>
                  <th>Generated At</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id}>
                    <td style={{ fontWeight: '500' }}>{report.name}</td>
                    <td>
                      <span style={{
                        padding: '2px 6px',
                        backgroundColor: '#f3f4f6',
                        borderRadius: '4px',
                        fontSize: '12px'
                      }}>
                        {report.type.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td>{new Date(report.generatedAt).toLocaleString()}</td>
                    <td>{getStatusBadge(report.status)}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {report.status === 'completed' && (
                          <button
                            className="btn btn-primary"
                            style={{ fontSize: '12px', padding: '4px 8px' }}
                          >
                            Download
                          </button>
                        )}
                        <button
                          className="btn btn-secondary"
                          style={{ fontSize: '12px', padding: '4px 8px' }}
                        >
                          View
                        </button>
                        <button
                          className="btn btn-danger"
                          style={{ fontSize: '12px', padding: '4px 8px' }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
