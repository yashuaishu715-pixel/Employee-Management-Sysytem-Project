import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { validateSignup } from '../utils/validators.js'

export default function Signup() {
  const { signup } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [msg, setMsg] = useState('')

  const change = (k, v) => setForm(prev => ({ ...prev, [k]: v }))

  const submit = (e) => {
    e.preventDefault()
    setMsg('')
    const errs = validateSignup(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    try {
      signup(form)
      nav('/dashboard', { replace: true })
    } catch (err) {
      setMsg(err.message || 'Signup failed')
    }
  }

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 520, margin: '40px auto' }}>
        <h2>Create your account</h2>
        {msg && <p style={{ color: 'crimson' }}>{msg}</p>}
        <form onSubmit={submit} className="grid">
          <label>Name</label>
          <input className="input" value={form.name} onChange={e=>change('name', e.target.value)} />
          {errors.name && <small style={{color:'crimson'}}>{errors.name}</small>}

          <label className="mt-12">Email</label>
          <input className="input" value={form.email} onChange={e=>change('email', e.target.value)} />
          {errors.email && <small style={{color:'crimson'}}>{errors.email}</small>}

          <label className="mt-12">Password</label>
          <input className="input" type="password" value={form.password} onChange={e=>change('password', e.target.value)} />
          {errors.password && <small style={{color:'crimson'}}>{errors.password}</small>}

          <button className="btn mt-20">Create Account</button>
        </form>
        <p className="mt-12" style={{color:'var(--muted)'}}>
          Already registered? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}
