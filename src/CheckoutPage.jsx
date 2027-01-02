import React, { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useLocation } from 'react-router-dom'
import { Nav } from './App'
import Footer from './Footer'
import { track } from './utils/track'
import { isLaunched } from './utils/launch.js'
import { notePaying, confirmPaid } from './intake/planFor.js'
import './CheckoutPage.css'

/* /checkout?buy=<lookup key>[&intake=<resume token>][&trip=<id>]
 *   The page a founder links from a proposal email. It asks /api/checkout for
 *   the catalogue, shows the one item the link names (its name, description and
 *   price exactly as the Stripe dashboard holds them) and a Pay button that
 *   creates a Checkout Session and sends the browser to Stripe. Nothing about
 *   the product or its price lives in this file: a key that is not for sale in
 *   the dashboard renders "not available", never a guess.
 *
 * /checkout/success?session_id=cs_…
 *   Where Stripe sends the buyer back. Reads what the session bought and says
 *   what happens next. Both routes are noindex: they are doors, not pages. */

const PATH = { buy: '/checkout', success: '/checkout/success' }

function useQuery() {
  const { search } = useLocation()
  return new window.URLSearchParams(search)
}

async function getJson(url, init) {
  const res = await fetch(url, init)
  const json = await res.json().catch(() => ({}))
  return { ok: res.ok, status: res.status, json }
}

function Shell({ title, children }) {
  return (
    <>
      <Helmet>
        <title>{`${title} | The Lads Travel Co.`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Nav scrolled={true} />
      <main className="co">
        <div className="co-inner">{children}</div>
      </main>
      <Footer />
    </>
  )
}

function Buy() {
  const q = useQuery()
  const key = q.get('buy') || ''
  const intake = q.get('intake') || ''
  const trip = q.get('trip') || ''
  /* The initial phase is decided from the URL, not set in an effect (the lint rule
   * react-hooks/set-state-in-effect is an error in this repo's pre-commit). */
  const [state, setState] = useState(() => ({ phase: key ? 'loading' : 'missing', item: null }))
  /* A buyer coming from their trip request brings its email in router state. */
  const { state: from } = useLocation()
  const [email, setEmail] = useState(from?.email || '')
  const [paying, setPaying] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let live = true
    if (!key) return undefined
    getJson('/api/checkout')
      .then(({ ok, status, json }) => {
        if (!live) return
        if (status === 503) return setState({ phase: 'off', item: null })
        if (!ok) return setState({ phase: 'error', item: null })
        const item = (json.items || []).find((i) => i.key === key) || null
        setState({ phase: item ? 'ready' : 'missing', item })
        if (item) track('checkout_view', { key })
      })
      .catch(() => live && setState({ phase: 'error', item: null }))
    return () => {
      live = false
    }
  }, [key])

  async function pay(e) {
    e.preventDefault()
    if (paying) return
    setPaying(true)
    setError('')
    track('checkout_start', { key })
    try {
      const { ok, json } = await getJson('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key,
          email: email.trim() || undefined,
          intake: intake || undefined,
          trip: trip || undefined,
          cancel: `${PATH.buy}${window.location.search}`,
        }),
      })
      if (!ok || !json.url) throw new Error(json.error || 'checkout failed')
      notePaying(intake)
      window.location.assign(json.url)
    } catch {
      setError(
        'We could not start the payment. Nothing was charged. Try again in a moment, or reply to our email and we will send a direct link.'
      )
      setPaying(false)
    }
  }

  const { phase, item } = state
  return (
    <Shell title="Checkout">
      <p className="co-eyebrow">CHECKOUT</p>
      {phase === 'loading' && <h1 className="co-title">One moment.</h1>}
      {phase === 'off' && (
        <>
          <h1 className="co-title">
            {isLaunched() ? 'Checkout is not available right now.' : 'Payments are not open yet.'}
          </h1>
          <p className="co-text">
            {isLaunched()
              ? 'Nothing was charged. If a founder sent you here, reply to that email and we will sort it out directly.'
              : 'We are setting this up. If a founder sent you here, reply to that email and we will sort it out directly.'}
          </p>
        </>
      )}
      {phase === 'error' && (
        <>
          <h1 className="co-title">Something went wrong on our side.</h1>
          <p className="co-text">Nothing was charged. Please try again in a few minutes.</p>
        </>
      )}
      {phase === 'missing' && (
        <>
          <h1 className="co-title">This item is not available.</h1>
          <p className="co-text">
            The link may be out of date. If a founder sent it, reply to that email and we will send
            a fresh one.
          </p>
          <Link className="co-link" to="/plan-your-trip">
            Or start a new trip request
          </Link>
        </>
      )}
      {phase === 'ready' && item && (
        <>
          <h1 className="co-title">{item.name}</h1>
          {item.description && <p className="co-text">{item.description}</p>}
          <div className="co-price">
            <span className="co-price-amount">{item.label}</span>
            {item.interval && <span className="co-price-interval">per {item.interval}</span>}
          </div>
          {item.interval && (
            <p className="co-text">
              This membership renews every {item.interval}, on the date you buy it, until you
              cancel. We write to you before it renews. To cancel, email{' '}
              <a href="mailto:brady@ladstravel.com">brady@ladstravel.com</a>.
            </p>
          )}
          <form className="co-form" onSubmit={pay}>
            <label className="co-label" htmlFor="co-email">
              {item.interval ? 'Email for your membership' : 'Email for your receipt'}
            </label>
            <input
              id="co-email"
              className="co-input"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="co-pay" type="submit" disabled={paying}>
              {paying ? 'Opening secure payment…' : `Pay ${item.label}`}
            </button>
            {error && <p className="co-error">{error}</p>}
            <p className="co-fine">
              Payment is taken by Stripe on its own secure page. We never see your card details. You
              will come straight back here when it is done.
            </p>
            <p className="co-fine">
              By paying you agree to the <Link to="/terms">terms</Link>. What can be refunded, and
              when, is on the <Link to="/refunds">refund page</Link>.
            </p>
          </form>
        </>
      )}
    </Shell>
  )
}

function Success() {
  const q = useQuery()
  const sid = q.get('session_id') || ''
  const [state, setState] = useState(() => ({ phase: sid ? 'loading' : 'missing', order: null }))

  useEffect(() => {
    let live = true
    if (!sid) return undefined
    getJson(`/api/checkout?session_id=${encodeURIComponent(sid)}`)
      .then(({ ok, json }) => {
        if (!live) return
        if (!ok) return setState({ phase: 'missing', order: null })
        setState({ phase: json.paid ? 'paid' : json.pending ? 'pending' : 'open', order: json })
        if (json.paid || json.pending) confirmPaid()
        if (json.paid) track('checkout_paid', { key: json.key || undefined })
      })
      .catch(() => live && setState({ phase: 'missing', order: null }))
    return () => {
      live = false
    }
  }, [sid])

  const { phase, order } = state
  return (
    <Shell title="Thank you">
      <p className="co-eyebrow">ORDER</p>
      {phase === 'loading' && <h1 className="co-title">One moment.</h1>}
      {phase === 'paid' && (
        <>
          <h1 className="co-title">Thank you. Your payment went through.</h1>
          <p className="co-text">
            {order.product ? `${order.product}, ${order.label}.` : `${order.label}.`}
            {order.email ? ` Your order is under ${order.email}.` : ''}
          </p>
          {order.hasRequest ? (
            <p className="co-text">
              We already have your trip request. A founder will email you with any questions, and
              again on the day the research starts.
            </p>
          ) : (
            <>
              <h2 className="co-next">Next: tell us about the trip</h2>
              <p className="co-text">
                Who is going, where, when and the budget. It takes a couple of minutes, and it is
                what a founder plans from.
                {order.email ? ' Use the same email so we can match it to your order.' : ''}
              </p>
              <Link
                className="co-pay co-pay--link"
                to="/plan-your-trip?ordered=1"
                onClick={() => track('plan_click', { source: 'checkout_success' })}
              >
                Tell us about the trip
              </Link>
            </>
          )}
          <p className="co-fine">
            Any question about your order:{' '}
            <a href="mailto:brady@ladstravel.com">brady@ladstravel.com</a>
          </p>
        </>
      )}
      {phase === 'pending' && (
        <>
          <h1 className="co-title">Thank you. Your payment is on its way.</h1>
          <p className="co-text">
            Your bank is still confirming it, which can take a few days. Your order is recorded and
            a founder will write to you once it clears.
          </p>
        </>
      )}
      {phase === 'open' && (
        <>
          <h1 className="co-title">This payment was not completed.</h1>
          <p className="co-text">
            Nothing was charged. If you meant to pay, go back to the link you were sent and try
            again.
          </p>
        </>
      )}
      {phase === 'missing' && (
        <>
          <h1 className="co-title">We could not find that order.</h1>
          <p className="co-text">
            If you have just paid, your payment is safe with Stripe. Write to{' '}
            <a href="mailto:brady@ladstravel.com">brady@ladstravel.com</a> and a founder will find
            it.
          </p>
        </>
      )}
      <Link className="co-link" to="/">
        Back to the home page
      </Link>
    </Shell>
  )
}

export default function CheckoutPage({ success = false }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  return success ? <Success /> : <Buy />
}
