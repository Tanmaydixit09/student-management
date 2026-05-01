import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'

const StatCard = ({ label, value, color }) => (
  <div style={{ background:'#fff', borderRadius:10, padding:'20px 24px', boxShadow:'0 1px 6px rgba(0,0,0,0.07)', borderLeft:`4px solid ${color}` }}>
    <p style={{ color:'#64748b', fontSize:13, marginBottom:6 }}>{label}</p>
    <p style={{ fontSize:28, fontWeight:700, color:'#1e293b' }}>{value}</p>
  </div>
)

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ students:0, courses:0, batches:0, enrollments:0 })

  useEffect(() => {
    if (user?.role === 'admin') {
      Promise.all([api.get('/students'), api.get('/courses'), api.get('/batches'), api.get('/enroll')])
        .then(([s,c,b,e]) => setStats({ students:s.data.count, courses:c.data.count, batches:b.data.count, enrollments:e.data.count }))
        .catch(() => {})
    }
  }, [user])

  return (
    <div style={{ padding:'32px 28px' }}>
      <h1 style={{ fontSize:24, fontWeight:700, color:'#1e293b' }}>Welcome, {user?.name} 👋</h1>
      <p style={{ color:'#64748b', marginBottom:28 }}>{user?.role === 'admin' ? 'Admin Dashboard' : 'Student Portal'}</p>

      {user?.role === 'admin' && (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:16 }}>
          <StatCard label="Total Students"    value={stats.students}    color="#3b82f6" />
          <StatCard label="Total Courses"     value={stats.courses}     color="#10b981" />
          <StatCard label="Total Batches"     value={stats.batches}     color="#f59e0b" />
          <StatCard label="Total Enrollments" value={stats.enrollments} color="#8b5cf6" />
        </div>
      )}

      {user?.role === 'student' && (
        <div style={{ background:'#fff', borderRadius:10, padding:24, boxShadow:'0 1px 6px rgba(0,0,0,0.07)' }}>
          <p>Use the menu above to view your <strong>profile</strong> and <strong>enrolled courses</strong>.</p>
        </div>
      )}
    </div>
  )
}
