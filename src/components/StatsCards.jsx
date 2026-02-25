import { useEffect, useMemo, useRef } from 'react'

export default function StatsCards({ employees }) {
  const count = employees.length
  const active = employees.filter(e => e.status === 'Active').length
  const onLeave = employees.filter(e => e.status === 'On Leave').length
  const inactive = employees.filter(e => e.status === 'Inactive').length
  const totalSalary = employees.reduce((s,e) => s + (e.salary || 0), 0)
  const avgSalary = Math.round(totalSalary / Math.max(count, 1))

  const byDept = useMemo(() => {
    const m = {}
    for (const e of employees) m[e.department] = (m[e.department] || 0) + 1
    return m
  }, [employees])

  const prog = useRef(null)
  useEffect(() => {
    if (!prog.current) return
    const pct = Math.round((active / Math.max(count,1)) * 100)
    requestAnimationFrame(() => { prog.current.style.width = pct + '%' })
  }, [active, count])

  return (
    <div className="grid three mt-20">
      <div className="card">
        <h3>Total Employees</h3>
        <p style={{fontSize:28, fontWeight:900, margin:'6px 0'}}>{count}</p>
        <div className="progress mt-12"><span ref={prog}></span></div>
        <small className="mt-12" style={{display:'block', color:'var(--muted)'}}>
          Active: {active} • On Leave: {onLeave} • Inactive: {inactive}
        </small>
      </div>
      <div className="card">
        <h3>Departments</h3>
        <div className="mt-12">
          {Object.keys(byDept).length ? Object.entries(byDept).map(([d, n]) => (
            <div key={d} className="row" style={{justifyContent:'space-between', marginBottom:8}}>
              <b>{d}</b><span>{n}</span>
            </div>
          )) : <small>No departments yet</small>}
        </div>
      </div>
      <div className="card">
        <h3>Salary Overview</h3>
        <div className="mt-12">
          <div className="row" style={{justifyContent:'space-between'}}>
            <span>Total</span><b>₹ {totalSalary.toLocaleString('en-IN')}</b>
          </div>
          <div className="row" style={{justifyContent:'space-between', marginTop:8}}>
            <span>Average</span><b>₹ {avgSalary.toLocaleString('en-IN')}</b>
          </div>
        </div>
      </div>
    </div>
  )
}
