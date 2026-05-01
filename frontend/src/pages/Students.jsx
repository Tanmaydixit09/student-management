import React, { useEffect, useState } from 'react'
import api from '../api/axios'

export default function Students() {
  const [students, setStudents] = useState([])
  const [loading, setLoading]   = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId]     = useState(null)
  const [msg, setMsg]           = useState('')
  const blank = { name:'', email:'', password:'', rollNo:'', phone:'', address:'' }
  const [form, setForm]         = useState(blank)

  const fetch = async () => {
    try { const { data } = await api.get('/students'); setStudents(data.data) }
    finally { setLoading(false) }
  }
  useEffect(() => { fetch() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      editId ? await api.put(`/students/${editId}`, form) : await api.post('/students', form)
      setMsg(editId ? 'Updated!' : 'Created!'); setShowForm(false); setEditId(null); setForm(blank); fetch()
    } catch (err) { setMsg(err.response?.data?.message || 'Error') }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this student?')) return
    await api.delete(`/students/${id}`); fetch()
  }

  const openEdit = (s) => {
    setEditId(s._id)
    setForm({ name:s.userId?.name||'', email:s.userId?.email||'', password:'', rollNo:s.rollNo, phone:s.phone||'', address:s.address||'' })
    setShowForm(true)
  }

  if (loading) return <div style={{ padding:32 }}>Loading…</div>

  return (
    <div style={s.page}>
      <div style={s.header}>
        <h2 style={s.h2}>Students</h2>
        <button style={s.addBtn} onClick={() => { setShowForm(!showForm); setEditId(null); setForm(blank) }}>+ Add Student</button>
      </div>
      {msg && <div style={s.msg}>{msg}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} style={s.form}>
          <h3 style={{ marginBottom:12 }}>{editId ? 'Edit Student' : 'New Student'}</h3>
          <div style={s.grid}>
            {[['name','Name','text'],['email','Email','email'],['password','Password','password'],['rollNo','Roll No','text'],['phone','Phone','text'],['address','Address','text']].map(([k,l,t]) => (
              <div key={k}>
                <label style={s.label}>{l}</label>
                <input style={s.input} type={t} value={form[k]}
                  required={['name','email','rollNo'].includes(k)}
                  onChange={e => setForm({ ...form, [k]: e.target.value })} />
              </div>
            ))}
          </div>
          <button style={s.saveBtn} type="submit">{editId ? 'Update' : 'Create'}</button>
          <button type="button" style={s.cancelBtn} onClick={() => setShowForm(false)}>Cancel</button>
        </form>
      )}

      <table style={s.table}>
        <thead>
          <tr>{['Roll No','Name','Email','Phone','Address','Actions'].map(h => <th key={h} style={s.th}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {students.map(st => (
            <tr key={st._id} style={s.tr}>
              <td style={s.td}>{st.rollNo}</td>
              <td style={s.td}>{st.userId?.name}</td>
              <td style={s.td}>{st.userId?.email}</td>
              <td style={s.td}>{st.phone||'—'}</td>
              <td style={s.td}>{st.address||'—'}</td>
              <td style={s.td}>
                <button style={s.editBtn} onClick={() => openEdit(st)}>Edit</button>
                <button style={s.delBtn}  onClick={() => handleDelete(st._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const s = {
  page:      { padding:'24px 28px' },
  header:    { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 },
  h2:        { fontSize:20, fontWeight:700, color:'#1e293b' },
  addBtn:    { background:'#3b82f6', color:'#fff', border:'none', padding:'8px 16px', borderRadius:7, cursor:'pointer', fontSize:14 },
  msg:       { background:'#d1fae5', color:'#065f46', padding:'10px 14px', borderRadius:7, marginBottom:14 },
  form:      { background:'#fff', padding:20, borderRadius:10, marginBottom:20, boxShadow:'0 1px 6px rgba(0,0,0,0.07)' },
  grid:      { display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:14 },
  label:     { display:'block', fontSize:12, fontWeight:500, marginBottom:4, color:'#374151' },
  input:     { width:'100%', padding:'8px 10px', borderRadius:6, border:'1px solid #d1d5db', fontSize:13, boxSizing:'border-box' },
  saveBtn:   { background:'#10b981', color:'#fff', border:'none', padding:'8px 18px', borderRadius:7, cursor:'pointer', marginRight:8 },
  cancelBtn: { background:'#e5e7eb', border:'none', padding:'8px 18px', borderRadius:7, cursor:'pointer' },
  table:     { width:'100%', borderCollapse:'collapse', background:'#fff', borderRadius:10, overflow:'hidden', boxShadow:'0 1px 6px rgba(0,0,0,0.07)' },
  th:        { background:'#f8fafc', padding:'10px 14px', textAlign:'left', fontSize:13, fontWeight:600, color:'#374151', borderBottom:'1px solid #e5e7eb' },
  tr:        { borderBottom:'1px solid #f1f5f9' },
  td:        { padding:'10px 14px', fontSize:13, color:'#374151' },
  editBtn:   { background:'#f59e0b', color:'#fff', border:'none', padding:'4px 10px', borderRadius:5, cursor:'pointer', marginRight:6, fontSize:12 },
  delBtn:    { background:'#ef4444', color:'#fff', border:'none', padding:'4px 10px', borderRadius:5, cursor:'pointer', fontSize:12 },
}
