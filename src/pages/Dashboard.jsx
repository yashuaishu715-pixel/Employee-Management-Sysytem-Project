import { useAuth } from '../context/AuthContext.jsx'
import { useEmployees } from '../context/EmployeesContext.jsx'
import StatsCards from '../components/StatsCards.jsx'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const { session } = useAuth()
  const { employees } = useEmployees()

  return (
    <div className="container">
      <h2>Welcome, {session?.name || 'User'} 👋</h2>
      <p style={{color:'var(--muted)'}}>Here’s a quick overview of your organization.</p>

      <StatsCards employees={employees} />

      <div className="card mt-20">
        <div className="row" style={{justifyContent:'space-between', alignItems:'center'}}>
          <div>
            <h3>Manage Employees</h3>
            <p style={{color:'var(--muted)'}}>Add, edit, search, sort and remove employees easily.</p>
          </div>
          <Link to="/employees" className="btn">Open Employees</Link>
        </div>
      </div>
    </div>
  )
}
