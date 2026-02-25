import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container center">
      <h2>404 — Not Found</h2>
      <p style={{color:'var(--muted)'}}>The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="btn mt-20">Go Home</Link>
    </div>
  )
}
