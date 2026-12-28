import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'
import { LAUNCH_LABEL, isLaunched } from './utils/launch.js'
import { GUIDE_ITEMS } from './Nav'

/* The footer is where the guides live now that the nav follows the visitor
   journey (Dec 14 2026). The guide list is shared with the nav's folded menu
   so the two can never disagree. */
const PLAN = [
  { label: 'Plan my trip', to: '/plan-your-trip' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Upcoming trips', to: '/2027' },
  { label: 'Destinations', to: '/global' },
  { label: 'Travel Club', to: '/club' },
]

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/ladstravelcompany/' },
  { label: 'TikTok', href: '#' },
  { label: 'YouTube', href: '#' },
]
const LIVE_SOCIALS = SOCIALS.filter((s) => s.href && s.href !== '#')

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer id="footer" className="lads-footer">
      <div className="lads-footer-inner">
        <div className="lads-footer-brand">
          <div className="lads-footer-mark">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.2" />
              <ellipse cx="16" cy="16" rx="14" ry="6" stroke="currentColor" strokeWidth="1.2" />
              <line x1="2" y1="16" x2="30" y2="16" stroke="currentColor" strokeWidth="1.2" />
              <line x1="16" y1="2" x2="16" y2="30" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span className="lads-footer-name">The Lads Travel Co.</span>
          </div>
          <p className="lads-footer-tag">
            Trip research and planning for groups. You book everything yourself.{' '}
            {isLaunched()
              ? 'Trip plans and the Travel Club are open.'
              : `Frameworks go on sale ${LAUNCH_LABEL}.`}
          </p>
        </div>

        <div className="lads-footer-cols">
          <div className="lads-footer-col">
            <div className="lads-footer-h">Plan</div>
            <ul>
              {PLAN.map((c) => (
                <li key={c.to}>
                  <Link to={c.to}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lads-footer-col">
            <div className="lads-footer-h">Guides</div>
            <ul>
              {GUIDE_ITEMS.map((c) => (
                <li key={c.to}>
                  <Link to={c.to}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lads-footer-col">
            <div className="lads-footer-h">The Lads</div>
            <ul>
              <li>
                <Link to="/lads">About the team</Link>
              </li>
              {LIVE_SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer noopener">
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="mailto:brady@ladstravel.com">brady@ladstravel.com</a>
              </li>
              <li>
                <Link to="/terms">Terms</Link>
              </li>
              <li>
                <Link to="/refunds">Refunds</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="lads-footer-base">
        <span>&copy; {year} The Lads Travel Co.</span>
        <span className="lads-footer-disclosure">
          We do not sell or book travel. Some activity links go through Viator and earn us a
          commission at no extra cost to you.
        </span>
        <span>ladstravel.com</span>
      </div>
    </footer>
  )
}
