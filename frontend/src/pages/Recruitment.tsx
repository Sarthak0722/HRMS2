import { useState, useEffect } from 'react'
// import { useAuth } from '../contexts/AuthContext'

interface JobPosting {
  id: string
  title: string
  department: string
  location: string
  type: 'full-time' | 'part-time' | 'contract'
  status: 'open' | 'closed' | 'paused'
  postedDate: string
  applicationsCount: number
}

interface Application {
  id: string
  candidateName: string
  email: string
  phone: string
  jobTitle: string
  appliedDate: string
  status: 'pending' | 'reviewed' | 'interviewed' | 'accepted' | 'rejected'
  experience: string
}

export const Recruitment: React.FC = () => {
  // const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('jobs')
  const [jobPostings, setJobPostings] = useState<JobPosting[]>([])
  const [applications, setApplications] = useState<Application[]>([])
  const [isLoading, setIsLoading] = useState(true)
  // const [showJobModal, setShowJobModal] = useState(false)
  const [showApplicationModal, setShowApplicationModal] = useState(false)
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null)

  // Mock data
  const mockJobPostings: JobPosting[] = [
    {
      id: '1',
      title: 'Senior Software Engineer',
      department: 'Engineering',
      location: 'San Francisco, CA',
      type: 'full-time',
      status: 'open',
      postedDate: '2024-01-10',
      applicationsCount: 15
    },
    {
      id: '2',
      title: 'HR Manager',
      department: 'Human Resources',
      location: 'New York, NY',
      type: 'full-time',
      status: 'open',
      postedDate: '2024-01-08',
      applicationsCount: 8
    },
    {
      id: '3',
      title: 'Marketing Specialist',
      department: 'Marketing',
      location: 'Remote',
      type: 'contract',
      status: 'closed',
      postedDate: '2024-01-05',
      applicationsCount: 23
    }
  ]

  const mockApplications: Application[] = [
    {
      id: '1',
      candidateName: 'John Smith',
      email: 'john.smith@email.com',
      phone: '+1 (555) 123-4567',
      jobTitle: 'Senior Software Engineer',
      appliedDate: '2024-01-12',
      status: 'pending',
      experience: '5 years'
    },
    {
      id: '2',
      candidateName: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 987-6543',
      jobTitle: 'HR Manager',
      appliedDate: '2024-01-11',
      status: 'reviewed',
      experience: '7 years'
    },
    {
      id: '3',
      candidateName: 'Mike Davis',
      email: 'mike.davis@email.com',
      phone: '+1 (555) 456-7890',
      jobTitle: 'Senior Software Engineer',
      appliedDate: '2024-01-10',
      status: 'interviewed',
      experience: '6 years'
    }
  ]

  useEffect(() => {
    setTimeout(() => {
      setJobPostings(mockJobPostings)
      setApplications(mockApplications)
      setIsLoading(false)
    }, 1000)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return '#28a745'
      case 'closed':
        return '#dc3545'
      case 'paused':
        return '#ffc107'
      case 'pending':
        return '#ffc107'
      case 'reviewed':
        return '#17a2b8'
      case 'interviewed':
        return '#6f42c1'
      case 'accepted':
        return '#28a745'
      case 'rejected':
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

  const renderJobPostings = () => (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ margin: 0, color: '#1f2937' }}>Job Postings</h3>
        <button
          className="btn btn-primary"
          onClick={() => {/* setShowJobModal(true) */}}
        >
          Create Job Posting
        </button>
      </div>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: '#6b7280' }}>Loading job postings...</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {jobPostings.map((job) => (
            <div key={job.id} className="card" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                <div>
                  <h4 style={{ margin: '0 0 8px 0', color: '#1f2937' }}>{job.title}</h4>
                  <div style={{ display: 'flex', gap: '16px', fontSize: '14px', color: '#6b7280' }}>
                    <span>{job.department}</span>
                    <span>•</span>
                    <span>{job.location}</span>
                    <span>•</span>
                    <span>{job.type.replace('-', ' ').toUpperCase()}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  {getStatusBadge(job.status)}
                  <button className="btn btn-secondary" style={{ fontSize: '12px', padding: '4px 8px' }}>
                    Edit
                  </button>
                </div>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>
                  Posted: {new Date(job.postedDate).toLocaleDateString()}
                </div>
                <div style={{ fontSize: '14px', color: '#007bff', fontWeight: '500' }}>
                  {job.applicationsCount} applications
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  const renderApplications = () => (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ margin: 0, color: '#1f2937' }}>Applications</h3>
      </div>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: '#6b7280' }}>Loading applications...</p>
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Job Title</th>
                <th>Experience</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id}>
                  <td>
                    <div>
                      <div style={{ fontWeight: '500' }}>{app.candidateName}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>{app.email}</div>
                    </div>
                  </td>
                  <td>{app.jobTitle}</td>
                  <td>{app.experience}</td>
                  <td>{new Date(app.appliedDate).toLocaleDateString()}</td>
                  <td>{getStatusBadge(app.status)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        className="btn btn-primary"
                        style={{ fontSize: '12px', padding: '4px 8px' }}
                        onClick={() => {
                          setSelectedApplication(app)
                          setShowApplicationModal(true)
                        }}
                      >
                        View
                      </button>
                      <button
                        className="btn btn-secondary"
                        style={{ fontSize: '12px', padding: '4px 8px' }}
                      >
                        Schedule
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
  )

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ color: '#1f2937', marginBottom: '8px' }}>Recruitment</h1>
        <p style={{ color: '#6b7280' }}>Manage job postings and candidate applications.</p>
      </div>

      {/* Tabs */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid #e5e7eb' }}>
          <button
            onClick={() => setActiveTab('jobs')}
            style={{
              padding: '12px 24px',
              border: 'none',
              background: activeTab === 'jobs' ? 'white' : 'transparent',
              color: activeTab === 'jobs' ? '#007bff' : '#6b7280',
              borderBottom: activeTab === 'jobs' ? '2px solid #007bff' : '2px solid transparent',
              cursor: 'pointer'
            }}
          >
            Job Postings
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            style={{
              padding: '12px 24px',
              border: 'none',
              background: activeTab === 'applications' ? 'white' : 'transparent',
              color: activeTab === 'applications' ? '#007bff' : '#6b7280',
              borderBottom: activeTab === 'applications' ? '2px solid #007bff' : '2px solid transparent',
              cursor: 'pointer'
            }}
          >
            Applications
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="card">
        {activeTab === 'jobs' ? renderJobPostings() : renderApplications()}
      </div>

      {/* Application Modal */}
      {showApplicationModal && selectedApplication && (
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
          <div className="card" style={{ width: '600px', maxWidth: '90vw', maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3>Application Details</h3>
              <button
                onClick={() => {
                  setShowApplicationModal(false)
                  setSelectedApplication(null)
                }}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}
              >
                ×
              </button>
            </div>
            
            <div style={{ display: 'grid', gap: '16px' }}>
              <div>
                <strong>Candidate:</strong> {selectedApplication.candidateName}
              </div>
              <div>
                <strong>Email:</strong> {selectedApplication.email}
              </div>
              <div>
                <strong>Phone:</strong> {selectedApplication.phone}
              </div>
              <div>
                <strong>Job Title:</strong> {selectedApplication.jobTitle}
              </div>
              <div>
                <strong>Experience:</strong> {selectedApplication.experience}
              </div>
              <div>
                <strong>Applied Date:</strong> {new Date(selectedApplication.appliedDate).toLocaleDateString()}
              </div>
              <div>
                <strong>Status:</strong> {getStatusBadge(selectedApplication.status)}
              </div>
            </div>

            <div style={{ marginTop: '24px', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                className="btn btn-danger"
                onClick={() => {
                  setApplications(prev => 
                    prev.map(app => 
                      app.id === selectedApplication.id ? { ...app, status: 'rejected' } : app
                    )
                  )
                  setShowApplicationModal(false)
                  setSelectedApplication(null)
                }}
              >
                Reject
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setApplications(prev => 
                    prev.map(app => 
                      app.id === selectedApplication.id ? { ...app, status: 'accepted' } : app
                    )
                  )
                  setShowApplicationModal(false)
                  setSelectedApplication(null)
                }}
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
