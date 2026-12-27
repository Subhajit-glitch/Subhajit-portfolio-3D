
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import './NotFound.css'

function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-top">
        <Link to="/" className="not-found-logo">
          SD<span>®</span>
        </Link>

        <span className="not-found-label">
          ERROR / 404
        </span>
      </div>

      <div className="not-found-content">
        <span className="not-found-eyebrow">
          <span className="not-found-dot" />
          PAGE NOT FOUND
        </span>

        <h1>
          4<span>0</span>4
        </h1>

        <h2>
          LOST IN
          <br />
          <span>THE VOID.</span>
        </h2>

        <p>
          The page you're looking for doesn't exist,
          has been moved or the URL is incorrect.
        </p>

        <Link to="/" className="not-found-button">
          <ArrowLeft size={18} />
          BACK TO HOMEPAGE
          <ArrowUpRight size={18} />
        </Link>
      </div>

      <div className="not-found-footer">
        <span>SUBHAJIT DAS © 2026</span>
        <span>404 — PAGE NOT FOUND</span>
      </div>
    </main>
  )
}

export default NotFound
