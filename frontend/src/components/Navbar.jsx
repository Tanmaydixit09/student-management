import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <nav style={s.nav}>
      <Link to="/dashboard" style={s.brand}>📚 StudentMS</Link>
      <div style={s.links}>
        {user?.role === 'admin' && (<>
          <Link to="/students"    style={s.link}>Students</Link>
          <Link to="/courses"     style={s.link}>Courses</Link>
          <Link to="/batches"     style={s.link}>Batches</Link>
          <Link to="/enrollments" style={s.link}>Enrollments</Link>
        </>)}
        {user?.role === 'student' && (<>
          <Link to="/my-profile" style={s.link}>My Profile</Link>
          <Link to="/my-courses" style={s.link}>My Courses</Link>
        </>)}
        <span style={s.name}>{user?.name}</span>
        <button onClick={handleLogout} style={s.btn}>Logout</button>
      </div>
    </nav>
  )
}

const s = {
  nav:   { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0 24px', height:56, background:'#1e293b' },
  brand: { color:'#fff', textDecoration:'none', fontWeight:700, fontSize:18 },
  links: { display:'flex', alignItems:'center', gap:20 },
  link:  { color:'#94a3b8', textDecoration:'none', fontSize:14 },
  name:  { color:'#e2e8f0', fontSize:13 },
  btn:   { background:'#ef4444', color:'#fff', border:'none', padding:'6px 14px', borderRadius:6, cursor:'pointer', fontSize:13 },
}

export default Navbar
