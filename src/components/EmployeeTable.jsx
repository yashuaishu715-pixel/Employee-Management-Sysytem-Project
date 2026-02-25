import { useMemo, useState } from 'react'

export default function EmployeeTable({ data, onEdit, onDelete }) {
  const [sort, setSort] = useState({ key: 'name', dir: 'asc' })

  const sorted = useMemo(() => {
    const list = [...data]
    const { key, dir } = sort
    list.sort((a,b) => {
      const va = typeof a[key] === 'string' ? a[key].toLowerCase() : a[key]
      const vb = typeof b[key] === 'string' ? b[key].toLowerCase() : b[key]
      if (va < vb) return dir === 'asc' ? -1 : 1
      if (va > vb) return dir === 'asc' ? 1 : -1
      return 0
    })
    return list
  }, [data, sort])

  const setColumn = (key) => {
    setSort(prev => prev.key === key ? ({ key, dir: prev.dir === 'asc' ? 'desc' : 'asc' }) : ({ key, dir: 'asc' }))
  }

  const head = (key, label) => (
    <th onClick={() => setColumn(key)}>
      {label} {sort.key === key ? (sort.dir === 'asc' ? '↑' : '↓') : ''}
    </th>
  )

  return (
    <div className="mt-20">
      <table className="table">
        <thead>
          <tr>
            {head('name','Name')}
            {head('email','Email')}
            {head('department','Department')}
            {head('role','Role')}
            {head('status','Status')}
            {head('salary','Salary')}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map(emp => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.role}</td>
              <td>
                <span className={`chip ${emp.status === 'Active' ? 'success' : emp.status === 'On Leave' ? 'info' : 'warn'}`}>
                  {emp.status}
                </span>
              </td>
              <td>₹ {emp.salary?.toLocaleString?.('en-IN') || 0}</td>
              <td className="row">
                <button className="btn ghost" onClick={() => onEdit(emp)}>Edit</button>
                <button className="btn danger" onClick={() => onDelete(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {!sorted.length && (
            <tr><td colSpan="7" className="center" style={{padding:'24px'}}>No employees found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
