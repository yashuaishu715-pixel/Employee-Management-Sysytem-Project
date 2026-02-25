import { useMemo, useState } from 'react'
import { useEmployees } from '../context/EmployeesContext.jsx'
import EmployeeForm from '../components/EmployeeForm.jsx'
import EmployeeTable from '../components/EmployeeTable.jsx'
import SearchBar from '../components/SearchBar.jsx'

export default function Employees() {
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useEmployees()
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return employees
    return employees.filter(e =>
      [e.name, e.email, e.department, e.role].some(v => (v || '').toLowerCase().includes(q))
    )
  }, [employees, query])

  const submitAdd = (emp) => {
    addEmployee(emp); setShowForm(false)
  }
  const submitEdit = (emp) => {
    updateEmployee(editing.id, emp); setEditing(null)
  }

  return (
    <div className="container">
      <div className="row" style={{justifyContent:'space-between', alignItems:'center'}}>
        <div>
          <h2>Employees</h2>
          <p style={{color:'var(--muted)'}}>Total: {employees.length}</p>
        </div>
        <button className="btn" onClick={()=>{ setShowForm(true); setEditing(null) }}>+ Add Employee</button>
      </div>

      <div className="card mt-20">
        <SearchBar value={query} onChange={setQuery} />
        <EmployeeTable
          data={filtered}
          onEdit={(emp) => { setEditing(emp); window.scrollTo({top:0, behavior:'smooth'}) }}
          onDelete={(id) => { if (confirm('Delete this employee?')) deleteEmployee(id) }}
        />
      </div>

      {(showForm || editing) && (
        <div className="card mt-20">
          <h3>{editing ? 'Edit Employee' : 'Add Employee'}</h3>
          <EmployeeForm
            initial={editing || undefined}
            onSubmit={editing ? submitEdit : submitAdd}
            onCancel={() => { setShowForm(false); setEditing(null) }}
          />
        </div>
      )}
    </div>
  )
}
