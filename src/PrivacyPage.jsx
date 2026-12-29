import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { siteUrl } from './utils/site.js'
import { Nav } from './App'
import Footer from './Footer'
import './PrivacyPage.css'

/* /privacy: Privacy Policy.
 *
 * Rewritten December 28, 2026 for the January 1, 2027 launch. The August 25
 * version named Cal.com, Shopify and GetYourGuide, said there was no checkout
 * on the site and that we sent no marketing email. All four had stopped being
 * true. DRAFT FOR ATTORNEY REVIEW; the open decisions are listed in
 * internal/launch-prep/legal-questions.md. */

const UPDATED = 'December 28, 2026'

function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('visible')
          obs.unobserve(el)
        }
      },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useReveal()
  const style = delay ? { transitionDelay: `${delay}ms` } : undefined
  return (
    <div ref={ref} className={`reveal ${className}`.trim()} style={style}>
      {children}
    </div>
  )
}

// Every third party the site actually loads or sends data to, audited from
// index.html, src/main.jsx, src/ and api/ on December 28, 2026. Keep this table
// in sync with the code: if a service is added or removed, it changes here in
// the same commit.
const THIRD_PARTIES = [
  {
    name: 'Stripe',
    role: 'Payments',
    detail:
      'Runs the checkout page and takes your payment. Stripe receives your card details, name, email and billing address. We receive your name, email, what you bought and the amount, and never the card.',
  },
  {
    name: 'Airtable',
    role: 'Our database',
    detail:
      'Stores the trip requests you send us and the record of each order (name, email, product, amount, payment status). Only the founders can open it.',
  },
  {
    name: 'Vercel',
    role: 'Hosting',
    detail:
      'Serves the site and runs the small programs behind the request form and the checkout. Keeps standard server logs (IP address, browser, requested page) and provides the site’s traffic and speed analytics.',
  },
  {
    name: 'Umami',
    role: 'Analytics',
    detail:
      'Traffic analytics that sets no cookies. Counts page views, referrers and which buttons are used (for example, how many people start a trip request), in aggregate. Does not follow you across other websites.',
  },
  {
    name: 'Microsoft Clarity',
    role: 'Session analytics',
    detail:
      'Records how pages are used (clicks, scrolling, session replays) so we can see what is confusing and fix it. Form fields are masked. Uses cookies.',
  },
  {
    name: 'MailerSend',
    role: 'Transactional email',
    detail:
      'Sends the confirmation when you send a trip request and the note when you place an order. Receives your name and email for that message only. Nothing is sent if this service is not switched on.',
  },
  {
    name: 'Formspree',
    role: 'Club interest list',
    detail:
      'Receives the Club interest form (your email and any answers you add) and passes it to us. Only runs when you press submit on that form.',
  },
  {
    name: 'Cloudinary',
    role: 'Media delivery',
    detail: 'Hosts and delivers the photographs and videos on the site.',
  },
  {
    name: 'Google Fonts',
    role: 'Typography',
    detail:
      'Serves the fonts the site is set in. Loading them means Google receives your IP address.',
  },
  {
    name: 'Viator',
    role: 'Tour booking partner',
    detail:
      'Some tour and activity links point to Viator. If you follow one, Viator knows you arrived from us. Anything you do there is governed by Viator’s privacy policy.',
  },
]

const COLLECTED = [
  {
    h: 'What you type into the trip request',
    p: 'Your first name and email, then whatever you choose to add: where you want to go, when, how many people, your budget, your phone number if you give it, the occasion, how you heard about us, and any notes. Companions you invite can add their own preferences through their own link. This only reaches us if you press send.',
  },
  {
    h: 'What Stripe sends us when you buy',
    p: 'Your name, your email, what you bought and the amount paid, plus a payment reference. That is the whole order record. Your card number, expiry and security code go to Stripe and stay with Stripe. We never see them.',
  },
  {
    h: 'What you give the Club interest list',
    p: 'Your email, and optionally where you want to go and when you might travel. Nothing else.',
  },
  {
    h: 'What gets collected automatically',
    p: 'Standard web analytics: pages viewed, roughly where in the world you are, what browser and device you used, what site referred you, and how you moved around the page. This is behavioural, not personal. We do not attach your name to it.',
  },
]

const NOT_DONE = [
  'We do not sell, rent or trade your information. Not to anyone, not ever.',
  'We do not run ads on this site, and there are no advertising or retargeting networks on it.',
  'We do not have accounts, logins or passwords. Your plan lives at a private link instead.',
  'We do not send marketing email unless you ticked the box asking for it. Every such email has an unsubscribe link, and one reply saying stop is enough.',
  'We do not set cookies of our own. Some of the third parties listed below do.',
]

export default function PrivacyPage() {
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>Privacy Policy | The Lads Travel Co.</title>
        <meta
          name="description"
          content="What The Lads Travel Co. collects, what we do not, how payment data is handled, and every third-party service the site uses. Plain language."
        />
        <link rel="canonical" href={siteUrl('/privacy')} />
      </Helmet>

      <Nav scrolled={true} />

      <main className="privacy-page">
        <header className="privacy-hero">
          <Reveal>
            <div className="privacy-eyebrow">PRIVACY</div>
            <h1 className="privacy-h1">
              What we collect, <em>and what we don&rsquo;t.</em>
            </h1>
            <p className="privacy-lede">
              This is a small company run by two people. We collect what we need to plan your trip
              and take your payment, and nothing more. Everything below is a plain description of
              what actually happens, not a template.
            </p>
            <div className="privacy-date">Last updated {UPDATED}</div>
          </Reveal>
        </header>

        <div className="privacy-body">
          <Reveal>
            <section className="privacy-section" aria-labelledby="collect-h">
              <h2 id="collect-h" className="privacy-h2">
                What we collect
              </h2>
              {COLLECTED.map((c) => (
                <div key={c.h} className="privacy-block">
                  <h3 className="privacy-h3">{c.h}</h3>
                  <p className="privacy-p">{c.p}</p>
                </div>
              ))}
            </section>
          </Reveal>

          <Reveal>
            <section className="privacy-section" aria-labelledby="use-h">
              <h2 id="use-h" className="privacy-h2">
                How we use it
              </h2>
              <p className="privacy-p">
                Trip requests are used to reply to you and plan the trip you asked about. Order
                records are used to deliver what you bought, to handle refunds, and to keep the
                accounts the law requires. Analytics are used to work out which pages are worth
                building on and which are broken. That is the entire list of purposes.
              </p>
              <p className="privacy-p">
                If you plan a trip with us at /plan-your-trip, your answers (and any answers your
                travel companions add through their own links) are stored in our private database so
                a founder can read them and research your trip. We use them only for that trip.
              </p>
              <p className="privacy-p">
                When you send a trip request or place an order we may send you one confirmation
                email about it. That is a receipt, not marketing, and it is sent whether or not you
                ticked the email box.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="privacy-section" aria-labelledby="never-h">
              <h2 id="never-h" className="privacy-h2">
                What we don&rsquo;t do
              </h2>
              <ul className="privacy-list">
                {NOT_DONE.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section className="privacy-section" aria-labelledby="payment-h">
              <h2 id="payment-h" className="privacy-h2">
                Payments
              </h2>
              <p className="privacy-p">
                Checkout happens on a page hosted by Stripe. You type your card details into
                Stripe&rsquo;s form, not ours. Stripe tells us that the payment succeeded and sends
                us your name, your email, what you bought and the amount. We store that in our order
                records so we can deliver your plan and handle any refund. We never see, store or
                handle a card number. Stripe&rsquo;s privacy policy covers what it does with what it
                receives.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="privacy-section" aria-labelledby="email-h">
              <h2 id="email-h" className="privacy-h2">
                Email
              </h2>
              <p className="privacy-p">
                There are two kinds. <strong>Service email</strong> is about something you did: a
                confirmation that your trip request arrived, a note about your order, a founder
                replying to you. You get those whether or not you opted in.{' '}
                <strong>Occasional email</strong> is new guides and Club news. You get those only if
                you ticked the box on the trip request asking for them. Every one carries an
                unsubscribe link, and a reply saying stop works too.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="privacy-section" aria-labelledby="third-h">
              <h2 id="third-h" className="privacy-h2">
                Third-party services
              </h2>
              <p className="privacy-p">
                These are every outside service the site loads or sends data to. Each one has its
                own privacy policy that governs what it does with what it receives.
              </p>
              <div className="privacy-table">
                {THIRD_PARTIES.map((t) => (
                  <div key={t.name} className="privacy-row">
                    <div className="privacy-row-head">
                      <span className="privacy-row-name">{t.name}</span>
                      <span className="privacy-row-role">{t.role}</span>
                    </div>
                    <p className="privacy-row-detail">{t.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="privacy-section" aria-labelledby="cookies-h">
              <h2 id="cookies-h" className="privacy-h2">
                Cookies &amp; analytics
              </h2>
              <p className="privacy-p">
                We don&rsquo;t set cookies ourselves. Microsoft Clarity does, in order to recognise
                a returning session. Stripe sets its own on the checkout page. Umami deliberately
                sets none. Blocking cookies or using a tracker blocker will not break anything on
                this site except the Stripe checkout page, which needs its own. Every other page
                works exactly the same with all of it blocked.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="privacy-section" aria-labelledby="links-h">
              <h2 id="links-h" className="privacy-h2">
                Private links
              </h2>
              <p className="privacy-p">
                Your trip request, your companions&rsquo; invitations and your finished plan each
                live at a web address that contains a long random code. Anyone who has the address
                can open the page, so treat it like a key: share it with your group and nobody else.
                The code is not a password and there is no account behind it. If a link has got out,
                email us and we will issue a new one.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="privacy-section" aria-labelledby="affiliate-h">
              <h2 id="affiliate-h" className="privacy-h2">
                Affiliate links
              </h2>
              <p className="privacy-p">
                Some links to tours and activities are Viator affiliate links. If you book through
                one, we may earn a commission <strong>at no extra cost to you</strong>. It never
                changes the price you pay.
              </p>
              <p className="privacy-p">
                It also doesn&rsquo;t change what we recommend. A place earns its spot in a guide by
                being good, not by paying us. Where a place comes from our own trips the page says
                so, and where it is researched rather than visited the page says that too.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="privacy-section" aria-labelledby="retention-h">
              <h2 id="retention-h" className="privacy-h2">
                How long we keep it
              </h2>
              <ul className="privacy-list">
                <li>
                  Trip requests and plans: deleted 12 months after you travel, or sooner if you ask.
                  A request that never becomes a trip is deleted 12 months after it was sent.
                </li>
                <li>
                  Order records: kept for as long as tax and accounting rules require, then deleted.
                </li>
                <li>Club interest list: kept until you unsubscribe or ask us to remove you.</li>
                <li>
                  Analytics: held by Umami and Clarity under their own retention periods, in
                  aggregate, without your name.
                </li>
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section className="privacy-section" aria-labelledby="choices-h">
              <h2 id="choices-h" className="privacy-h2">
                Your rights
              </h2>
              <p className="privacy-p">
                Email <a href="mailto:brady@ladstravel.com">brady@ladstravel.com</a> and ask us to
                tell you what we hold about you, to correct it, or to delete it. We will do it, and
                we won&rsquo;t make you prove you have a legal right to ask. Depending on where you
                live you may formally have those rights anyway. We would rather just honour the
                request than argue about jurisdiction. The one thing we cannot delete on request is
                an order record the law requires us to keep.
              </p>
              <p className="privacy-p">
                The site and everything we sell are for adults. You must be 18 or over to buy from
                us, and we do not knowingly collect anything from anyone under 18. If you think we
                have, tell us and we will delete it.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="privacy-section" aria-labelledby="changes-h">
              <h2 id="changes-h" className="privacy-h2">
                Changes
              </h2>
              <p className="privacy-p">
                If we add a service or change what we collect, we update this page and move the date
                at the top. If a change matters to people who have already bought from us, we tell
                them by email.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="privacy-section privacy-contact" aria-labelledby="contact-h">
              <h2 id="contact-h" className="privacy-h2">
                Contact
              </h2>
              <p className="privacy-p">
                The Lads Travel Co., LLC, Michigan, United States. Questions about any of this go to{' '}
                <a href="mailto:brady@ladstravel.com">brady@ladstravel.com</a>. A real person reads
                it. See also our <Link to="/terms">Terms of Service</Link> and{' '}
                <Link to="/refunds">Refund and Cancellation Policy</Link>.
              </p>
              <p className="privacy-back">
                <Link to="/">&larr; Back to The Lads Travel Co.</Link>
              </p>
            </section>
          </Reveal>
        </div>
      </main>

      <Footer />
    </>
  )
}
