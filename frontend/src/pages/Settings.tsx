import { useState } from 'react'
// import { useAuth } from '../contexts/AuthContext'

export const Settings: React.FC = () => {
  // const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('general')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')

  const tabs = [
    { id: 'general', label: 'General Settings' },
    { id: 'company', label: 'Company Info' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'security', label: 'Security' },
    { id: 'integrations', label: 'Integrations' }
  ]

  const handleSave = () => {
    setIsLoading(true)
    setMessage('')
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setMessage('Settings saved successfully!')
      setTimeout(() => setMessage(''), 3000)
    }, 1000)
  }

  const renderGeneralSettings = () => (
    <div>
      <h3 style={{ marginBottom: '20px', color: '#1f2937' }}>General Settings</h3>
      
      <div className="form-group">
        <label className="form-label">System Name</label>
        <input
          type="text"
          className="form-input"
          defaultValue="HRMS System"
          placeholder="Enter system name"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Default Language</label>
        <select className="form-input">
          <option value="en">English</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Time Zone</label>
        <select className="form-input">
          <option value="UTC">UTC</option>
          <option value="EST">Eastern Time</option>
          <option value="PST">Pacific Time</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Date Format</label>
        <select className="form-input">
          <option value="MM/DD/YYYY">MM/DD/YYYY</option>
          <option value="DD/MM/YYYY">DD/MM/YYYY</option>
          <option value="YYYY-MM-DD">YYYY-MM-DD</option>
        </select>
      </div>
    </div>
  )

  const renderCompanySettings = () => (
    <div>
      <h3 style={{ marginBottom: '20px', color: '#1f2937' }}>Company Information</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div className="form-group">
          <label className="form-label">Company Name</label>
          <input
            type="text"
            className="form-input"
            defaultValue="Acme Corporation"
            placeholder="Enter company name"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Company Code</label>
          <input
            type="text"
            className="form-input"
            defaultValue="ACME001"
            placeholder="Enter company code"
          />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Address</label>
        <textarea
          className="form-input"
          rows={3}
          defaultValue="123 Business Street, City, State 12345"
          placeholder="Enter company address"
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div className="form-group">
          <label className="form-label">Phone</label>
          <input
            type="tel"
            className="form-input"
            defaultValue="+1 (555) 123-4567"
            placeholder="Enter phone number"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-input"
            defaultValue="info@acme.com"
            placeholder="Enter email address"
          />
        </div>
      </div>
    </div>
  )

  const renderNotificationSettings = () => (
    <div>
      <h3 style={{ marginBottom: '20px', color: '#1f2937' }}>Notification Settings</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: '500' }}>Email Notifications</div>
            <div style={{ fontSize: '14px', color: '#6b7280' }}>Receive notifications via email</div>
          </div>
          <input type="checkbox" defaultChecked />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: '500' }}>Leave Request Notifications</div>
            <div style={{ fontSize: '14px', color: '#6b7280' }}>Get notified about new leave requests</div>
          </div>
          <input type="checkbox" defaultChecked />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: '500' }}>Employee Updates</div>
            <div style={{ fontSize: '14px', color: '#6b7280' }}>Get notified about employee changes</div>
          </div>
          <input type="checkbox" />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: '500' }}>System Alerts</div>
            <div style={{ fontSize: '14px', color: '#6b7280' }}>Receive system maintenance alerts</div>
          </div>
          <input type="checkbox" defaultChecked />
        </div>
      </div>
    </div>
  )

  const renderSecuritySettings = () => (
    <div>
      <h3 style={{ marginBottom: '20px', color: '#1f2937' }}>Security Settings</h3>
      
      <div className="form-group">
        <label className="form-label">Session Timeout (minutes)</label>
        <input
          type="number"
          className="form-input"
          defaultValue="30"
          min="5"
          max="480"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Password Policy</label>
        <select className="form-input">
          <option value="basic">Basic (6+ characters)</option>
          <option value="medium">Medium (8+ characters, mixed case)</option>
          <option value="strong">Strong (12+ characters, special chars)</option>
        </select>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div>
          <div style={{ fontWeight: '500' }}>Two-Factor Authentication</div>
          <div style={{ fontSize: '14px', color: '#6b7280' }}>Require 2FA for all users</div>
        </div>
        <input type="checkbox" />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontWeight: '500' }}>IP Whitelist</div>
          <div style={{ fontSize: '14px', color: '#6b7280' }}>Restrict access to specific IP addresses</div>
        </div>
        <input type="checkbox" />
      </div>
    </div>
  )

  const renderIntegrations = () => (
    <div>
      <h3 style={{ marginBottom: '20px', color: '#1f2937' }}>Integrations</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="card" style={{ padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: '500' }}>Payroll System</div>
              <div style={{ fontSize: '14px', color: '#6b7280' }}>Integrate with external payroll services</div>
            </div>
            <button className="btn btn-primary" style={{ fontSize: '12px' }}>Configure</button>
          </div>
        </div>

        <div className="card" style={{ padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: '500' }}>Email Service</div>
              <div style={{ fontSize: '14px', color: '#6b7280' }}>Configure SMTP settings for notifications</div>
            </div>
            <button className="btn btn-primary" style={{ fontSize: '12px' }}>Configure</button>
          </div>
        </div>

        <div className="card" style={{ padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: '500' }}>Calendar Integration</div>
              <div style={{ fontSize: '14px', color: '#6b7280' }}>Sync with Google Calendar or Outlook</div>
            </div>
            <button className="btn btn-secondary" style={{ fontSize: '12px' }}>Coming Soon</button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralSettings()
      case 'company':
        return renderCompanySettings()
      case 'notifications':
        return renderNotificationSettings()
      case 'security':
        return renderSecuritySettings()
      case 'integrations':
        return renderIntegrations()
      default:
        return renderGeneralSettings()
    }
  }

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ color: '#1f2937', marginBottom: '8px' }}>Settings</h1>
        <p style={{ color: '#6b7280' }}>Manage system settings and configurations.</p>
      </div>

      {message && (
        <div className="success" style={{ marginBottom: '20px' }}>
          {message}
        </div>
      )}

      <div style={{ display: 'flex', gap: '24px' }}>
        {/* Sidebar */}
        <div style={{ width: '250px', flexShrink: 0 }}>
          <div className="card" style={{ padding: '0' }}>
            <div style={{ padding: '20px', borderBottom: '1px solid #e5e7eb' }}>
              <h3 style={{ margin: 0, fontSize: '16px' }}>Settings</h3>
            </div>
            <div style={{ padding: '0' }}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    width: '100%',
                    padding: '12px 20px',
                    border: 'none',
                    background: activeTab === tab.id ? '#f3f4f6' : 'transparent',
                    color: activeTab === tab.id ? '#1f2937' : '#6b7280',
                    textAlign: 'left',
                    cursor: 'pointer',
                    borderBottom: '1px solid #e5e7eb'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1 }}>
          <div className="card">
            {renderTabContent()}
            
            <div style={{ marginTop: '32px', paddingTop: '20px', borderTop: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => window.location.reload()}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleSave}
                  disabled={isLoading}
                >
                  {isLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
