import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { session, logout } = useAuth()
  const nav = useNavigate()
  const { pathname } = useLocation()

  const onLogout = () => {
    logout()
    nav('/login')
  }

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand">
          <span className="brand-logo">EM</span>
          <span>Employee Management</span>
        </Link>

        <div className="row">
          <Link to="/" className="btn ghost">Home</Link>
          {session && (
            <>
              <Link to="/dashboard" className="btn ghost">Dashboard</Link>
              <Link to="/employees" className="btn ghost">Employees</Link>
              <button className="btn" onClick={onLogout}>Logout</button>
            </>
          )}
          {!session && pathname !== '/login' && <Link to="/login" className="btn">Login</Link>}
          {!session && pathname !== '/signup' && <Link to="/signup" className="btn secondary">Signup</Link>}
        </div>
      </div>
    </nav>
  )
}
