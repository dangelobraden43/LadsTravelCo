import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

/* The in-app 404. Before Dec 14 2026 React Router had no catch-all, so a
   mistyped path inside the app rendered a blank dark page with no words on it.
   Reuses the route-error styles from RouteBoundary so the two failure pages
   read as one family. Direct hits on an unknown path never reach this: Vercel
   has no SPA fallback rewrite and serves its own 404, which is what search
   engines should see. */
export default function NotFoundPage() {
  return (
    <div className="route-error">
      <Helmet>
        <title>Page not found | The Lads Travel Co.</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="route-error-inner">
        <div className="route-error-label">PAGE NOT FOUND</div>
        <h1 className="route-error-title">There is nothing at this address.</h1>
        <p className="route-error-text">
          The page may have moved, or the link was typed wrong. Everything we publish is reachable
          from the home page.
        </p>
        <div className="route-error-actions">
          <Link className="route-error-btn" to="/">
            BACK TO HOME
          </Link>
          <Link className="route-error-link" to="/plan-your-trip">
            Plan a trip instead
          </Link>
        </div>
      </div>
    </div>
  )
}
