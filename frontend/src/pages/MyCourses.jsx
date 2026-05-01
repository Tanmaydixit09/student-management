import React, { useEffect, useState } from 'react'
import api from '../api/axios'

export default function MyCourses() {
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading]         = useState(true)

  useEffect(() => {
    api.get('/enroll/me').then(({ data }) => setEnrollments(data.data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <div style={{ padding:32 }}>Loading…</div>

  const badgeStyle = (status) => ({
    padding:'3px 10px', borderRadius:99, fontSize:11, fontWeight:500, whiteSpace:'nowrap', marginLeft:8,
    background: status==='active'?'#d1fae5':status==='completed'?'#dbeafe':'#fee2e2',
    color: status==='active'?'#065f46':status==='completed'?'#1e40af':'#991b1b',
  })

  return (
    <div style={{ padding:'24px 28px' }}>
      <h2 style={{ fontSize:20, fontWeight:700, color:'#1e293b', marginBottom:20 }}>My Enrolled Courses</h2>
      {enrollments.length === 0 ? (
        <p style={{ color:'#64748b' }}>You are not enrolled in any courses yet.</p>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:16 }}>
          {enrollments.map(e => (
            <div key={e._id} style={{ background:'#fff', borderRadius:12, padding:20, boxShadow:'0 1px 6px rgba(0,0,0,0.07)' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
                <h3 style={{ fontSize:16, fontWeight:700, color:'#1e293b', flex:1 }}>{e.courseId?.title}</h3>
                <span style={badgeStyle(e.status)}>{e.status}</span>
              </div>
              <p style={{ fontSize:13, color:'#64748b', marginBottom:12 }}>{e.courseId?.description || 'No description'}</p>
              <div style={{ display:'flex', gap:14, fontSize:13, color:'#374151', marginBottom:10 }}>
                <span>⏱ {e.courseId?.duration} weeks</span>
                <span>💰 ₹{e.courseId?.fees}</span>
              </div>
              <div style={{ background:'#f8fafc', borderRadius:7, padding:'10px 12px', fontSize:13, marginBottom:10 }}>
                <strong>Batch:</strong> {e.batchId?.name}<br />
                <span style={{ fontSize:12, color:'#64748b' }}>
                  {e.batchId?.startDate ? new Date(e.batchId.startDate).toLocaleDateString() : ''} —{' '}
                  {e.batchId?.endDate   ? new Date(e.batchId.endDate).toLocaleDateString()   : ''}
                </span>
              </div>
              <p style={{ fontSize:12, color:'#94a3b8' }}>Enrolled: {new Date(e.enrolledAt).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
