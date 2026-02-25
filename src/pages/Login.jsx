import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { validateLogin } from '../utils/validators.js'

export default function Login() {
  const { login } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [msg, setMsg] = useState('')

  const change = (k, v) => setForm(prev => ({ ...prev, [k]: v }))

  const submit = (e) => {
    e.preventDefault()
    setMsg('')
    const errs = validateLogin(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    try {
      login(form)
      nav(loc.state?.from?.pathname || '/dashboard', { replace: true })
    } catch (err) {
      setMsg(err.message || 'Login failed')
    }
  }

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 520, margin: '40px auto' }}>
        <h2>Login</h2>
        {msg && <p style={{ color: 'crimson' }}>{msg}</p>}
        <form onSubmit={submit} className="grid">
          <label>Email</label>
          <input className="input" value={form.email} onChange={e=>change('email', e.target.value)} />
          {errors.email && <small style={{color:'crimson'}}>{errors.email}</small>}

          <label className="mt-12">Password</label>
          <input className="input" type="password" value={form.password} onChange={e=>change('password', e.target.value)} />
          {errors.password && <small style={{color:'crimson'}}>{errors.password}</small>}

          <button className="btn mt-20">Login</button>
        </form>
        <p className="mt-12" style={{color:'var(--muted)'}}>
          Don’t have an account? <Link to="/signup">Signup</Link>
        </p>
        <p className="mt-12"><small>Demo admin: <b>admin@ems.dev</b> / <b>Admin@123</b></small></p>
      </div>
    </div>
  )
}
