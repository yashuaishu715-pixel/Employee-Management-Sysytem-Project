import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <section className="hero">
      <div className="card" style={{ maxWidth: 880 }}>
        <h1>Run your team with ease.</h1>
        <p>Signup, login, and manage employees on a clean, responsive dashboard. No backend required — demo data is stored locally in your browser.</p>
        <div className="row" style={{ justifyContent:'center' }}>
          <Link to="/signup" className="btn">Get Started</Link>
          <Link to="/login" className="btn secondary">I already have an account</Link>
        </div>
        <div className="mt-20">
          <small>Demo admin: <b>admin@ems.dev</b> / <b>Admin@123</b></small>
        </div>
      </div>
    </section>
  )
}
