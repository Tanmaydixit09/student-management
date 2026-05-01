import React, { useEffect, useState } from 'react'
import api from '../api/axios'

export default function Batches() {
  const [batches, setBatches]   = useState([])
  const [courses, setCourses]   = useState([])
  const [showForm, setShowForm] = useState(false)
  const blank = { name:'', courseId:'', startDate:'', endDate:'', capacity:30 }
  const [form, setForm]         = useState(blank)

  const fetchData = async () => {
    const [b, c] = await Promise.all([api.get('/batches'), api.get('/courses')])
    setBatches(b.data.data); setCourses(c.data.data)
  }
  useEffect(() => { fetchData() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    await api.post('/batches', form)
    setShowForm(false); setForm(blank); fetchData()
  }

  return (
    <div style={{ padding:'24px 28px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
        <h2 style={{ fontSize:20, fontWeight:700, color:'#1e293b' }}>Batches</h2>
        <button style={{ background:'#3b82f6', color:'#fff', border:'none', padding:'8px 16px', borderRadius:7, cursor:'pointer' }} onClick={() => setShowForm(!showForm)}>+ Add Batch</button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ background:'#fff', padding:20, borderRadius:10, marginBottom:20, boxShadow:'0 1px 6px rgba(0,0,0,0.07)', maxWidth:480 }}>
          <h3 style={{ marginBottom:12 }}>New Batch</h3>
          <label style={{ display:'block', fontSize:12, fontWeight:500, marginBottom:4 }}>Batch Name</label>
          <input style={{ width:'100%', padding:'8px 10px', borderRadius:6, border:'1px solid #d1d5db', fontSize:13, marginBottom:12, boxSizing:'border-box' }}
            required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <label style={{ display:'block', fontSize:12, fontWeight:500, marginBottom:4 }}>Course</label>
          <select style={{ width:'100%', padding:'8px 10px', borderRadius:6, border:'1px solid #d1d5db', fontSize:13, marginBottom:12, boxSizing:'border-box' }}
            required value={form.courseId} onChange={e => setForm({ ...form, courseId: e.target.value })}>
            <option value="">— Select Course —</option>
            {courses.map(c => <option key={c._id} value={c._id}>{c.title}</option>)}
          </select>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:12 }}>
            <div>
              <label style={{ display:'block', fontSize:12, fontWeight:500, marginBottom:4 }}>Start Date</label>
              <input style={{ width:'100%', padding:'8px 10px', borderRadius:6, border:'1px solid #d1d5db', fontSize:13, boxSizing:'border-box' }}
                type="date" required value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} />
            </div>
            <div>
              <label style={{ display:'block', fontSize:12, fontWeight:500, marginBottom:4 }}>End Date</label>
              <input style={{ width:'100%', padding:'8px 10px', borderRadius:6, border:'1px solid #d1d5db', fontSize:13, boxSizing:'border-box' }}
                type="date" required value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} />
            </div>
          </div>
          <label style={{ display:'block', fontSize:12, fontWeight:500, marginBottom:4 }}>Capacity</label>
          <input style={{ width:'100%', padding:'8px 10px', borderRadius:6, border:'1px solid #d1d5db', fontSize:13, marginBottom:14, boxSizing:'border-box' }}
            type="number" value={form.capacity} onChange={e => setForm({ ...form, capacity: e.target.value })} />
          <button style={{ background:'#10b981', color:'#fff', border:'none', padding:'8px 18px', borderRadius:7, cursor:'pointer', marginRight:8 }} type="submit">Create Batch</button>
          <button type="button" style={{ background:'#e5e7eb', border:'none', padding:'8px 18px', borderRadius:7, cursor:'pointer' }} onClick={() => setShowForm(false)}>Cancel</button>
        </form>
      )}

      <table style={{ width:'100%', borderCollapse:'collapse', background:'#fff', borderRadius:10, overflow:'hidden', boxShadow:'0 1px 6px rgba(0,0,0,0.07)' }}>
        <thead>
          <tr>{['Batch','Course','Start','End','Capacity','Status'].map(h => (
            <th key={h} style={{ background:'#f8fafc', padding:'10px 14px', textAlign:'left', fontSize:13, fontWeight:600, color:'#374151', borderBottom:'1px solid #e5e7eb' }}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {batches.map(b => (
            <tr key={b._id} style={{ borderBottom:'1px solid #f1f5f9' }}>
              <td style={{ padding:'10px 14px', fontSize:13 }}>{b.name}</td>
              <td style={{ padding:'10px 14px', fontSize:13 }}>{b.courseId?.title}</td>
              <td style={{ padding:'10px 14px', fontSize:13 }}>{new Date(b.startDate).toLocaleDateString()}</td>
              <td style={{ padding:'10px 14px', fontSize:13 }}>{new Date(b.endDate).toLocaleDateString()}</td>
              <td style={{ padding:'10px 14px', fontSize:13 }}>{b.capacity}</td>
              <td style={{ padding:'10px 14px', fontSize:13, color:b.isActive?'#10b981':'#ef4444', fontWeight:500 }}>{b.isActive?'Active':'Inactive'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
