import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'student' })
  const { register, loading, error } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try { await register(form); navigate('/dashboard') } catch {}
  }

  const fields = [
    ['name','Name','text','Your full name'],
    ['email','Email','email','you@example.com'],
    ['password','Password','password','min 6 chars'],
  ]

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h2 style={s.title}>Create Account</h2>
        {error && <div style={s.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          {fields.map(([key, label, type, ph]) => (
            <div key={key}>
              <label style={s.label}>{label}</label>
              <input style={s.input} type={type} required placeholder={ph}
                value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} />
            </div>
          ))}
          <label style={s.label}>Role</label>
          <select style={s.input} value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>
          <button style={s.btn} type="submit" disabled={loading}>
            {loading ? 'Registering…' : 'Register'}
          </button>
        </form>
        <p style={s.foot}>Have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}

const s = {
  page:  { minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#f1f5f9' },
  card:  { background:'#fff', padding:36, borderRadius:12, width:400, boxShadow:'0 4px 24px rgba(0,0,0,0.08)' },
  title: { textAlign:'center', marginBottom:20, fontSize:22 },
  label: { display:'block', fontSize:13, fontWeight:500, marginBottom:4, color:'#374151' },
  input: { width:'100%', padding:'9px 12px', borderRadius:7, border:'1px solid #d1d5db', fontSize:14, marginBottom:14, boxSizing:'border-box' },
  btn:   { width:'100%', padding:10, background:'#3b82f6', color:'#fff', border:'none', borderRadius:7, fontSize:15, cursor:'pointer', fontWeight:500 },
  error: { background:'#fee2e2', color:'#991b1b', padding:'10px 14px', borderRadius:7, fontSize:13, marginBottom:16 },
  foot:  { textAlign:'center', marginTop:16, fontSize:13 },
}
