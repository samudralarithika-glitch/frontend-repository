import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Login            from '../pages/Login.jsx'
import Register         from '../pages/Register.jsx'
import StudentDashboard from '../pages/StudentDashboard.jsx'
import FacultyDashboard from '../pages/FacultyDashboard.jsx'
import AdminDashboard   from '../pages/AdminDashboard.jsx'
import ApplyLeave       from '../pages/ApplyLeave.jsx'

function PrivateRoute({ children, roles }) {
  const { user, loading } = useAuth()
  if (loading) return <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh',color:'var(--text2)'}}>Loading...</div>
  if (!user)   return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

function RoleHome() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (user.role === 'STUDENT') return <Navigate to="/student"  replace />
  if (user.role === 'TEACHER') return <Navigate to="/faculty"  replace />
  if (user.role === 'ADMIN')   return <Navigate to="/admin"    replace />
  return <Navigate to="/login" replace />
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/"         element={<RoleHome />} />
      <Route path="/login"    element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/student"  element={<PrivateRoute roles={['STUDENT']}><StudentDashboard /></PrivateRoute>} />
      <Route path="/faculty"  element={<PrivateRoute roles={['TEACHER']}><FacultyDashboard /></PrivateRoute>} />
      <Route path="/admin"    element={<PrivateRoute roles={['ADMIN']}><AdminDashboard /></PrivateRoute>} />
      <Route path="/apply"    element={<PrivateRoute roles={['STUDENT']}><ApplyLeave /></PrivateRoute>} />
      <Route path="*"         element={<Navigate to="/" replace />} />
    </Routes>
  )
}
