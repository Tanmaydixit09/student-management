import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'

import Login       from './pages/Login'
import Register    from './pages/Register'
import Dashboard   from './pages/Dashboard'
import Students    from './pages/Students'
import Courses     from './pages/Courses'
import Batches     from './pages/Batches'
import Enrollments from './pages/Enrollments'
import MyProfile   from './pages/MyProfile'
import MyCourses   from './pages/MyCourses'

const Layout = ({ children }) => {
  const { user } = useAuth()
  return (
    <div style={{ minHeight:'100vh', background:'#f1f5f9' }}>
      {user && <Navbar />}
      <main>{children}</main>
    </div>
  )
}

function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

        <Route path="/students"    element={<ProtectedRoute roles={['admin']}><Students /></ProtectedRoute>} />
        <Route path="/courses"     element={<ProtectedRoute><Courses /></ProtectedRoute>} />
        <Route path="/batches"     element={<ProtectedRoute roles={['admin']}><Batches /></ProtectedRoute>} />
        <Route path="/enrollments" element={<ProtectedRoute roles={['admin']}><Enrollments /></ProtectedRoute>} />

        <Route path="/my-profile" element={<ProtectedRoute roles={['student']}><MyProfile /></ProtectedRoute>} />
        <Route path="/my-courses" element={<ProtectedRoute roles={['student']}><MyCourses /></ProtectedRoute>} />

        <Route path="/"   element={<Navigate to="/dashboard" replace />} />
        <Route path="*"   element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Layout>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
