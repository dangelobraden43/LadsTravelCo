import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Nav from './Nav'
import PhotoStrip from './PhotoStrip'
import Footer from './Footer'
import HowItWorks from './HowItWorks'
import EarlyAccess from './EarlyAccess'
import Hero from './home/Hero'
import Problem from './home/Problem'
import UpcomingTrips from './home/UpcomingTrips'
import Different from './home/Different'
import Frameworks from './home/Frameworks'
import Closing from './home/Closing'
import './home/Home.css'

/* THE HOMEPAGE — rebuilt Dec 14 2026 as a sales page.
 *
 * Before: 1,587 lines in this file. A WebGL parallax hero with no button, the
 * globe, How It Works, four count-up statistics, two photo strips, a "where do
 * you want to go" row, the Ladder, a system-stats grid, a team section, the
 * early-access form, and six scroll-driven "worlds" with their own videos and
 * particles. The pitch was made five different ways and nothing told a visitor
 * what they would receive or what to do next. On a phone, the one call to
 * action was display:none.
 *
 * Now: eight sections in the order a stranger needs them. Hero (what we do, two
 * actions) · the problem · how it works · upcoming trips · what makes it
 * different · three example frameworks · the Club interest list · closing
 * action. The globe moved to /global, where the destinations are. The worlds
 * system (src/worlds/) and the Ladder are no longer imported by anything; the
 * files stay until the next clean-up pass so the deletion is its own commit.
 *
 * Nav and PhotoStrip used to be defined here and every page imports them from
 * './App'. They live in their own files now and are re-exported below so no
 * other page had to change. */

export default function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const plan = () => navigate('/plan-your-trip')

  /* The nav's "How it works" is /#how-it-works. Arriving from another page
     with that hash scrolls to the section once it has rendered; arriving
     without one starts at the top. */
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      const t = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80)
      return () => window.clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [location.hash])

  return (
    <div className="hm">
      {/* The homepage declares its own canonical. index.html must not carry
          one: in an SPA a static canonical overrides every route. */}
      <Helmet>
        <link rel="canonical" href="https://ladstravel.com/" />
      </Helmet>
      <Nav scrolled={false} />
      <main>
        <Hero onPlan={plan} />
        <Problem />
        <HowItWorks />
        <UpcomingTrips />
        <Different />
        <Frameworks />
        <EarlyAccess variant="compact" source="homepage" />
        <Closing onPlan={plan} />
      </main>
      <Footer />
    </div>
  )
}

export { Nav, PhotoStrip }
