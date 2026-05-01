import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function MyProfile() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    api.get('/auth/me').then(({ data }) => setProfile(data.studentProfile))
  }, [])

  return (
    <div style={{ padding:'24px 28px' }}>
      <h2 style={{ fontSize:20, fontWeight:700, color:'#1e293b', marginBottom:20 }}>My Profile</h2>
      <div style={{ display:'flex', alignItems:'center', gap:20, background:'#fff', borderRadius:12, padding:24, marginBottom:16, boxShadow:'0 1px 6px rgba(0,0,0,0.07)' }}>
        <div style={{ width:64, height:64, borderRadius:'50%', background:'#3b82f6', color:'#fff', fontSize:28, fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center' }}>
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h3 style={{ fontSize:20, fontWeight:700, color:'#1e293b', marginBottom:4 }}>{user?.name}</h3>
          <p style={{ color:'#64748b', fontSize:14, marginBottom:8 }}>{user?.email}</p>
          <span style={{ background:'#dbeafe', color:'#1e40af', fontSize:12, padding:'3px 10px', borderRadius:99, fontWeight:500 }}>Student</span>
        </div>
      </div>
      {profile && (
        <div style={{ background:'#fff', borderRadius:12, padding:24, boxShadow:'0 1px 6px rgba(0,0,0,0.07)' }}>
          <h3 style={{ marginBottom:16, fontSize:15, fontWeight:600 }}>Student Details</h3>
          {[
            ['Roll Number', profile.rollNo],
            ['Phone', profile.phone||'—'],
            ['Address', profile.address||'—'],
            ['Gender', profile.gender||'—'],
            ['Date of Birth', profile.dob ? new Date(profile.dob).toLocaleDateString() : '—'],
          ].map(([label, val]) => (
            <div key={label} style={{ display:'flex', justifyContent:'space-between', padding:'10px 0', borderBottom:'1px solid #f1f5f9' }}>
              <span style={{ color:'#64748b', fontSize:13 }}>{label}</span>
              <span style={{ color:'#1e293b', fontSize:13, fontWeight:500 }}>{val}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
