import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="page-placeholder">
      <h2>404</h2>
      <p>Page not found.</p>
      <p>
        Back to <Link className="nav-link" to="/">Home</Link>
      </p>
    </section>
  )
}

export default NotFoundPage
