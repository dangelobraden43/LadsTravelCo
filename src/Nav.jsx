import React, { useEffect, useState } from 'react'
import { track } from './utils/track.js'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import './Nav.css'

/* THE NAV — rebuilt Dec 14 2026 around what a visitor is meant to do.
 *
 * Before: four browse pills (Global, Outdoors, Bucket List, Local) and a gold
 * "Plan your trip" button that was display:none below 768px. On a phone, the
 * one thing we want a stranger to do did not exist.
 *
 * Now: four items that follow the visitor journey, and the primary action
 * visible at every width. On phones the four items fold into a menu; the
 * action never does. The guides (Outdoors, Local, Bucket List, Deals, the
 * Christmas markets) live in the menu and the footer; they are still live and
 * indexed, they are just not the front door any more. */

export const NAV_ITEMS = [
  { label: 'How it works', to: '/#how-it-works' },
  { label: 'Upcoming trips', to: '/trips' },
  { label: 'Destinations', to: '/global' },
  { label: 'Club', to: '/club' },
]

export const GUIDE_ITEMS = [
  { label: 'Full 2027 schedule', to: '/2027' },
  { label: 'Bucket list', to: '/bucket-list' },
  { label: 'National parks', to: '/outdoors' },
  { label: 'Lads Local', to: '/local' },
  { label: 'Christmas markets', to: '/christmas-markets' },
  { label: 'Holiday travel sales', to: '/deals' },
]

export const PLAN_PATH = '/plan-your-trip'

function Mark() {
  return (
    <svg
      className="nav-mark"
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="16" cy="16" rx="14" ry="6" stroke="currentColor" strokeWidth="1.2" />
      <line x1="2" y1="16" x2="30" y2="16" stroke="currentColor" strokeWidth="1.2" />
      <line x1="16" y1="2" x2="16" y2="30" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

export default function Nav({ scrolled = true }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  /* The menu closes when a link in it is used (see go) and on Escape, and the
     page behind it does not scroll while it is open. */
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  /* "How it works" is a section of the home page. From the home page it
     scrolls; from anywhere else it navigates home and the home page scrolls
     on arrival (App.jsx reads the hash). */
  const go = (to) => (e) => {
    setOpen(false)
    if (to.startsWith('/#') && location.pathname === '/') {
      e.preventDefault()
      const el = document.getElementById(to.slice(2))
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
  const plan = () => {
    setOpen(false)
    track('plan_click', { source: 'nav' })
    navigate(PLAN_PATH)
  }

  const active = (to) => (to.startsWith('/#') ? false : location.pathname === to)

  return (
    <nav className={`nav${scrolled ? ' nav--scrolled' : ''}${open ? ' nav--open' : ''}`}>
      <div className="nav-inner">
        <Link to="/" className="nav-brand" aria-label="The Lads Travel Co. home">
          <Mark />
          <span className="nav-wordmark">The Lads Travel Co.</span>
        </Link>

        <div className="nav-links" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link${active(item.to) ? ' is-active' : ''}`}
              onClick={go(item.to)}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <button className="nav-cta" type="button" onClick={plan}>
            Plan my trip
          </button>
          <button
            className="nav-menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="nav-burger" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="nav-menu" id="nav-menu" hidden={!open}>
        <div className="nav-menu-inner">
          <div className="nav-menu-group">
            {NAV_ITEMS.map((item) => (
              <Link key={item.to} to={item.to} className="nav-menu-link" onClick={go(item.to)}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className="nav-menu-group">
            <div className="nav-menu-h">Guides</div>
            {GUIDE_ITEMS.map((item) => (
              <Link key={item.to} to={item.to} className="nav-menu-link nav-menu-link--quiet">
                {item.label}
              </Link>
            ))}
          </div>
          <div className="nav-menu-group">
            <Link to="/lads" className="nav-menu-link nav-menu-link--quiet">
              About the Lads
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
