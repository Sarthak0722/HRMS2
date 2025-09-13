import axios from 'axios'
import { LoginRequest, LoginResponse, ApiResponse, PaginatedResponse, Employee, Department } from 'shared'

const AUTH_API_URL = import.meta.env.VITE_AUTH_API_URL || 'http://localhost:3001'
const EMPLOYEE_API_URL = import.meta.env.VITE_EMPLOYEE_API_URL || 'http://localhost:3003'
const HR_API_URL = import.meta.env.VITE_HR_API_URL || 'http://localhost:3002'

// Create separate API instances for different services
const authApiClient = axios.create({
  baseURL: AUTH_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

const employeeApiClient = axios.create({
  baseURL: EMPLOYEE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

const hrApiClient = axios.create({
  baseURL: HR_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Create a unified API instance for backward compatibility
// const api = authApiClient

// Add auth token to all requests
const addAuthToken = (config: any) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}

// Handle auth errors
const handleAuthError = (error: any) => {
  if (error.response?.status === 401) {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/login'
  }
  return Promise.reject(error)
}

// Apply interceptors to all API instances
[authApiClient, employeeApiClient, hrApiClient].forEach(apiInstance => {
  apiInstance.interceptors.request.use(addAuthToken)
  apiInstance.interceptors.response.use(
    (response) => response,
    handleAuthError
  )
})

export const authApi = {
  login: (credentials: LoginRequest): Promise<{ data: LoginResponse }> =>
    authApiClient.post('/api/auth/login', credentials),
  register: (userData: any): Promise<{ data: LoginResponse }> =>
    authApiClient.post('/api/auth/register', userData),
  logout: (): Promise<{ data: ApiResponse }> =>
    authApiClient.post('/api/auth/logout'),
}

export const employeeApi = {
  getEmployees: (page = 1, limit = 10): Promise<{ data: PaginatedResponse<Employee> }> =>
    employeeApiClient.get(`/api/employees?page=${page}&limit=${limit}`),
  getEmployee: (id: string): Promise<{ data: ApiResponse<Employee> }> =>
    employeeApiClient.get(`/api/employees/${id}`),
  createEmployee: (employee: Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>): Promise<{ data: ApiResponse<Employee> }> =>
    employeeApiClient.post('/api/employees', employee),
  updateEmployee: (id: string, employee: Partial<Employee>): Promise<{ data: ApiResponse<Employee> }> =>
    employeeApiClient.put(`/api/employees/${id}`, employee),
  deleteEmployee: (id: string): Promise<{ data: ApiResponse }> =>
    employeeApiClient.delete(`/api/employees/${id}`),
}

export const departmentApi = {
  getDepartments: (page = 1, limit = 10): Promise<{ data: PaginatedResponse<Department> }> =>
    hrApiClient.get(`/api/departments?page=${page}&limit=${limit}`),
  getDepartment: (id: string): Promise<{ data: ApiResponse<Department> }> =>
    hrApiClient.get(`/api/departments/${id}`),
  createDepartment: (department: Omit<Department, 'id' | 'createdAt' | 'updatedAt'>): Promise<{ data: ApiResponse<Department> }> =>
    hrApiClient.post('/api/departments', department),
  updateDepartment: (id: string, department: Partial<Department>): Promise<{ data: ApiResponse<Department> }> =>
    hrApiClient.put(`/api/departments/${id}`, department),
  deleteDepartment: (id: string): Promise<{ data: ApiResponse }> =>
    hrApiClient.delete(`/api/departments/${id}`),
}

export const leaveApi = {
  getLeaveRequests: (page = 1, limit = 10): Promise<{ data: PaginatedResponse<any> }> =>
    hrApiClient.get(`/api/leave-requests?page=${page}&limit=${limit}`),
  getLeaveRequest: (id: string): Promise<{ data: ApiResponse<any> }> =>
    hrApiClient.get(`/api/leave-requests/${id}`),
  createLeaveRequest: (leaveRequest: any): Promise<{ data: ApiResponse<any> }> =>
    hrApiClient.post('/api/leave-requests', leaveRequest),
  updateLeaveRequest: (id: string, leaveRequest: any): Promise<{ data: ApiResponse<any> }> =>
    hrApiClient.put(`/api/leave-requests/${id}`, leaveRequest),
  deleteLeaveRequest: (id: string): Promise<{ data: ApiResponse }> =>
    hrApiClient.delete(`/api/leave-requests/${id}`),
}
