import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function Courses() {
  const { user } = useAuth()
  const [courses, setCourses]   = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId]     = useState(null)
  const blank = { title:'', description:'', duration:'', fees:'' }
  const [form, setForm]         = useState(blank)

  const fetch = async () => { const { data } = await api.get('/courses'); setCourses(data.data) }
  useEffect(() => { fetch() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    editId ? await api.put(`/courses/${editId}`, form) : await api.post('/courses', form)
    setShowForm(false); setEditId(null); setForm(blank); fetch()
  }

  return (
    <div style={{ padding:'24px 28px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
        <h2 style={{ fontSize:20, fontWeight:700, color:'#1e293b' }}>Courses</h2>
        {user?.role === 'admin' && (
          <button style={{ background:'#3b82f6', color:'#fff', border:'none', padding:'8px 16px', borderRadius:7, cursor:'pointer' }}
            onClick={() => { setShowForm(!showForm); setEditId(null); setForm(blank) }}>+ Add Course</button>
        )}
      </div>

      {showForm && user?.role === 'admin' && (
        <form onSubmit={handleSubmit} style={{ background:'#fff', padding:20, borderRadius:10, marginBottom:20, boxShadow:'0 1px 6px rgba(0,0,0,0.07)', maxWidth:480 }}>
          <h3 style={{ marginBottom:12 }}>{editId ? 'Edit Course' : 'New Course'}</h3>
          {[['title','Title','text'],['description','Description','text'],['duration','Duration (weeks)','number'],['fees','Fees (₹)','number']].map(([k,l,t]) => (
            <div key={k} style={{ marginBottom:10 }}>
              <label style={{ display:'block', fontSize:12, fontWeight:500, marginBottom:4 }}>{l}</label>
              <input style={{ width:'100%', padding:'8px 10px', borderRadius:6, border:'1px solid #d1d5db', fontSize:13, boxSizing:'border-box' }}
                type={t} required value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />
            </div>
          ))}
          <button style={{ background:'#10b981', color:'#fff', border:'none', padding:'8px 18px', borderRadius:7, cursor:'pointer', marginRight:8 }} type="submit">{editId ? 'Update' : 'Create'}</button>
          <button type="button" style={{ background:'#e5e7eb', border:'none', padding:'8px 18px', borderRadius:7, cursor:'pointer' }} onClick={() => setShowForm(false)}>Cancel</button>
        </form>
      )}

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:16 }}>
        {courses.map(c => (
          <div key={c._id} style={{ background:'#fff', borderRadius:10, padding:20, boxShadow:'0 1px 6px rgba(0,0,0,0.07)' }}>
            <h3 style={{ fontSize:15, fontWeight:700, marginBottom:6, color:'#1e293b' }}>{c.title}</h3>
            <p style={{ fontSize:13, color:'#64748b', marginBottom:12 }}>{c.description || 'No description'}</p>
            <div style={{ display:'flex', gap:14, fontSize:13, color:'#374151', marginBottom:12 }}>
              <span>⏱ {c.duration} weeks</span>
              <span>💰 ₹{c.fees}</span>
            </div>
            {user?.role === 'admin' && (
              <button style={{ background:'#f59e0b', color:'#fff', border:'none', padding:'5px 12px', borderRadius:5, cursor:'pointer', fontSize:12 }}
                onClick={() => { setEditId(c._id); setForm({ title:c.title, description:c.description||'', duration:c.duration, fees:c.fees }); setShowForm(true) }}>Edit</button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
