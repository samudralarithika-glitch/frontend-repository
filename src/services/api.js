import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// Auth
export const login    = (data) => api.post('/auth/login', data)
export const register = (data) => api.post('/auth/register', data)
export const getMe    = ()     => api.get('/auth/me')

// Students
export const getStudents          = ()         => api.get('/students')
export const getStudentById       = (id)       => api.get(`/students/${id}`)
export const createStudent        = (data)     => api.post('/students', data)
export const updateStudent        = (id, data) => api.put(`/students/${id}`, data)
export const deleteStudent        = (id)       => api.delete(`/students/${id}`)

// Leaves
export const applyLeave           = (studentId, data) => api.post(`/leaves/apply/${studentId}`, data)
export const getAllLeaves          = (status)          => api.get('/leaves', { params: status ? { status } : {} })
export const getPendingLeaves     = ()                 => api.get('/leaves/pending')
export const getLeavesByStudent   = (studentId)       => api.get(`/leaves/student/${studentId}`)
export const getLeaveById         = (id)              => api.get(`/leaves/${id}`)
export const updateLeaveStatus    = (id, data)        => api.patch(`/leaves/${id}/status`, data)
export const cancelLeave          = (id, studentId)   => api.patch(`/leaves/${id}/cancel/${studentId}`)
export const deleteLeave          = (id)              => api.delete(`/leaves/${id}`)

export default api
