import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const { login, loading, error } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try { await login(form.email, form.password); navigate('/dashboard') } catch {}
  }

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h2 style={s.title}>📚 Student Management</h2>
        <p style={s.sub}>Sign in to your account</p>
        {error && <div style={s.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <label style={s.label}>Email</label>
          <input style={s.input} type="email" required placeholder="admin@example.com"
            value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <label style={s.label}>Password</label>
          <input style={s.input} type="password" required placeholder="••••••••"
            value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          <button style={s.btn} type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
        <p style={s.foot}>No account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  )
}

const s = {
  page:  { minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#f1f5f9' },
  card:  { background:'#fff', padding:36, borderRadius:12, width:380, boxShadow:'0 4px 24px rgba(0,0,0,0.08)' },
  title: { textAlign:'center', marginBottom:4, fontSize:22 },
  sub:   { textAlign:'center', color:'#64748b', fontSize:14, marginBottom:24 },
  label: { display:'block', fontSize:13, fontWeight:500, marginBottom:4, color:'#374151' },
  input: { width:'100%', padding:'9px 12px', borderRadius:7, border:'1px solid #d1d5db', fontSize:14, marginBottom:14, boxSizing:'border-box' },
  btn:   { width:'100%', padding:10, background:'#3b82f6', color:'#fff', border:'none', borderRadius:7, fontSize:15, cursor:'pointer', fontWeight:500 },
  error: { background:'#fee2e2', color:'#991b1b', padding:'10px 14px', borderRadius:7, fontSize:13, marginBottom:16 },
  foot:  { textAlign:'center', marginTop:16, fontSize:13 },
}
