import { useEffect, useState } from 'react'
import { validateEmployee } from '../utils/validators'

const DEPTS = ['Engineering', 'Design', 'HR', 'Sales', 'Finance', 'Operations']
const ROLES = ['Frontend Dev','Backend Dev','Fullstack Dev','UX Designer','HR Manager','AE','Accountant','Ops Exec']
const STATUS = ['Active','On Leave','Inactive']

export default function EmployeeForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => initial ?? {
    name: '', email: '', department: '', role: '', status: 'Active', salary: ''
  })
  const [errors, setErrors] = useState({})

  useEffect(() => { if (initial) setForm(initial) }, [initial])

  const change = (k, v) => setForm(prev => ({ ...prev, [k]: v }))

  const submit = (e) => {
    e.preventDefault()
    const errs = validateEmployee(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    onSubmit({ ...form, salary: Number(form.salary || 0) })
  }

  return (
    <form onSubmit={submit} className="grid two mt-12">
      <div>
        <label>Name</label>
        <input className="input" value={form.name} onChange={e=>change('name', e.target.value)} />
        {errors.name && <small style={{color:'crimson'}}>{errors.name}</small>}
      </div>
      <div>
        <label>Email</label>
        <input className="input" value={form.email} onChange={e=>change('email', e.target.value)} />
        {errors.email && <small style={{color:'crimson'}}>{errors.email}</small>}
      </div>
      <div>
        <label>Department</label>
        <select className="select" value={form.department} onChange={e=>change('department', e.target.value)}>
          <option value="">Select department</option>
          {DEPTS.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        {errors.department && <small style={{color:'crimson'}}>{errors.department}</small>}
      </div>
      <div>
        <label>Role</label>
        <select className="select" value={form.role} onChange={e=>change('role', e.target.value)}>
          <option value="">Select role</option>
          {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
        {errors.role && <small style={{color:'crimson'}}>{errors.role}</small>}
      </div>
      <div>
        <label>Status</label>
        <select className="select" value={form.status} onChange={e=>change('status', e.target.value)}>
          {STATUS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        {errors.status && <small style={{color:'crimson'}}>{errors.status}</small>}
      </div>
      <div>
        <label>Annual Salary (₹)</label>
        <input className="input" type="number" min="0" value={form.salary}
               onChange={e=>change('salary', e.target.value)} />
      </div>

      <div className="row mt-12" style={{ gridColumn: '1/-1', justifyContent:'flex-end' }}>
        {onCancel && <button type="button" className="btn ghost" onClick={onCancel}>Cancel</button>}
        <button className="btn">Save</button>
      </div>
    </form>
  )
}
