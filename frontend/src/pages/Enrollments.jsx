import React, { useEffect, useState } from 'react'
import api from '../api/axios'

export default function Enrollments() {
  const [enrollments, setEnrollments] = useState([])
  const [students, setStudents]       = useState([])
  const [courses, setCourses]         = useState([])
  const [batches, setBatches]         = useState([])
  const [showForm, setShowForm]       = useState(false)
  const [form, setForm]               = useState({ studentId:'', courseId:'', batchId:'' })
  const [msg, setMsg]                 = useState('')

  const fetchAll = async () => {
    const [e,s,c,b] = await Promise.all([api.get('/enroll'), api.get('/students'), api.get('/courses'), api.get('/batches')])
    setEnrollments(e.data.data); setStudents(s.data.data); setCourses(c.data.data); setBatches(b.data.data)
  }
  useEffect(() => { fetchAll() }, [])

  const handleEnroll = async (e) => {
    e.preventDefault()
    try {
      await api.post('/enroll', form)
      setMsg('Enrolled successfully!'); setShowForm(false); fetchAll()
    } catch (err) { setMsg(err.response?.data?.message || 'Error') }
  }

  const filteredBatches = batches.filter(b => {
    const id = b.courseId?._id || b.courseId
    return id === form.courseId
  })

  const badgeStyle = (status) => ({
    padding:'3px 10px', borderRadius:99, fontSize:12, fontWeight:500,
    background: status==='active'?'#d1fae5':status==='completed'?'#dbeafe':'#fee2e2',
    color: status==='active'?'#065f46':status==='completed'?'#1e40af':'#991b1b',
  })

  return (
    <div style={{ padding:'24px 28px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
        <h2 style={{ fontSize:20, fontWeight:700, color:'#1e293b' }}>Enrollments</h2>
        <button style={{ background:'#3b82f6', color:'#fff', border:'none', padding:'8px 16px', borderRadius:7, cursor:'pointer' }} onClick={() => setShowForm(!showForm)}>+ Enroll Student</button>
      </div>
      {msg && <div style={{ background:'#d1fae5', color:'#065f46', padding:'10px 14px', borderRadius:7, marginBottom:14 }}>{msg}</div>}

      {showForm && (
        <form onSubmit={handleEnroll} style={{ background:'#fff', padding:20, borderRadius:10, marginBottom:20, boxShadow:'0 1px 6px rgba(0,0,0,0.07)', maxWidth:440 }}>
          <h3 style={{ marginBottom:12 }}>New Enrollment</h3>
          {[
            ['Student', 'studentId', students, s => `${s.userId?.name} (${s.rollNo})`],
            ['Course',  'courseId',  courses,  c => c.title],
          ].map(([label, key, options, getText]) => (
            <div key={key}>
              <label style={{ display:'block', fontSize:12, fontWeight:500, marginBottom:4 }}>{label}</label>
              <select style={{ width:'100%', padding:'8px 10px', borderRadius:6, border:'1px solid #d1d5db', fontSize:13, marginBottom:12, boxSizing:'border-box' }}
                required value={form[key]}
                onChange={e => setForm({ ...form, [key]: e.target.value, ...(key==='courseId'?{batchId:''}:{}) })}>
                <option value="">— Select {label} —</option>
                {options.map(o => <option key={o._id} value={o._id}>{getText(o)}</option>)}
              </select>
            </div>
          ))}
          <label style={{ display:'block', fontSize:12, fontWeight:500, marginBottom:4 }}>Batch</label>
          <select style={{ width:'100%', padding:'8px 10px', borderRadius:6, border:'1px solid #d1d5db', fontSize:13, marginBottom:14, boxSizing:'border-box' }}
            required value={form.batchId} onChange={e => setForm({ ...form, batchId: e.target.value })}>
            <option value="">— Select Batch —</option>
            {filteredBatches.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
          </select>
          <button style={{ background:'#10b981', color:'#fff', border:'none', padding:'8px 18px', borderRadius:7, cursor:'pointer', marginRight:8 }} type="submit">Enroll</button>
          <button type="button" style={{ background:'#e5e7eb', border:'none', padding:'8px 18px', borderRadius:7, cursor:'pointer' }} onClick={() => setShowForm(false)}>Cancel</button>
        </form>
      )}

      <table style={{ width:'100%', borderCollapse:'collapse', background:'#fff', borderRadius:10, overflow:'hidden', boxShadow:'0 1px 6px rgba(0,0,0,0.07)' }}>
        <thead>
          <tr>{['Student','Roll No','Course','Batch','Date','Status'].map(h => (
            <th key={h} style={{ background:'#f8fafc', padding:'10px 14px', textAlign:'left', fontSize:13, fontWeight:600, color:'#374151', borderBottom:'1px solid #e5e7eb' }}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {enrollments.map(e => (
            <tr key={e._id} style={{ borderBottom:'1px solid #f1f5f9' }}>
              <td style={{ padding:'10px 14px', fontSize:13 }}>{e.studentId?.userId?.name}</td>
              <td style={{ padding:'10px 14px', fontSize:13 }}>{e.studentId?.rollNo}</td>
              <td style={{ padding:'10px 14px', fontSize:13 }}>{e.courseId?.title}</td>
              <td style={{ padding:'10px 14px', fontSize:13 }}>{e.batchId?.name}</td>
              <td style={{ padding:'10px 14px', fontSize:13 }}>{new Date(e.enrolledAt).toLocaleDateString()}</td>
              <td style={{ padding:'10px 14px', fontSize:13 }}><span style={badgeStyle(e.status)}>{e.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
