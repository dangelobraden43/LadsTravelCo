import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { siteUrl } from './utils/site.js'
import { Nav } from './App'
import Footer from './Footer'
import './RefundPage.css'

/* /refunds: Refund and Cancellation Policy.
 *
 * DRAFT FOR ATTORNEY REVIEW (Brady approved drafting Dec 14 2026). Where a
 * founder decision is still open, the sentence here takes the most
 * customer-friendly reading and the decision is listed in
 * internal/launch-prep/legal-questions.md. Nothing here names a price or an
 * amount: refunds are described as "full" or "a portion", and the amounts are
 * whatever Stripe charged. */

const UPDATED = 'January 2, 2027'

const PLAN_STAGES = [
  {
    when: 'Before the research starts',
    what: (
      <>
        <strong>Full refund.</strong> We email you on the day we start the research. Cancel any time
        before that email and we refund the whole amount you paid.
      </>
    ),
  },
  {
    when: 'After the research starts, before delivery',
    what: (
      <>
        <strong>A refund less the work done.</strong> The research is real work, so we keep a
        portion that reflects the work done and refund the rest. We tell you the figure before we
        process it.
      </>
    ),
  },
  {
    when: 'After delivery',
    what: (
      <>
        <strong>No refund, with one exception.</strong> Once the plan is on your private link, the
        work is done. If the plan is materially wrong because of our error, tell us. We fix it
        first. If we cannot fix it, we refund you.
      </>
    ),
  },
]

const CLUB_STAGES = [
  {
    when: 'First 14 days, or until the first plan is delivered',
    what: (
      <>
        <strong>Full refund.</strong> Whichever of the two comes later. Email us and we refund the
        whole membership.
      </>
    ),
  },
  {
    when: 'After that',
    what: (
      <>
        <strong>Cancel any time and keep the year.</strong> Your membership runs to the end of your
        membership year, with every plan still in it, and does not renew. We do not give partial
        refunds for plans you have not used.
      </>
    ),
  },
]

export default function RefundPage() {
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>Refund and Cancellation Policy | The Lads Travel Co.</title>
        <meta
          name="description"
          content="How refunds and cancellations work for trip plans and Lads Travel Club memberships from The Lads Travel Co. When you get a full refund, when you get part of one, and how to ask."
        />
        <link rel="canonical" href={siteUrl('/refunds')} />
      </Helmet>

      <Nav scrolled={true} />

      <main className="refund-page">
        <header className="refund-hero">
          <div className="refund-eyebrow">REFUNDS AND CANCELLATION</div>
          <h1 className="refund-h1">
            Change your mind? <em>Here is what happens.</em>
          </h1>
          <p className="refund-lede">
            We would rather refund you than have you keep something you do not want. This page says
            exactly when you get your money back, in full or in part, and how to ask. It is part of
            our <Link to="/terms">Terms of Service</Link>.
          </p>
          <div className="refund-date">Last updated {UPDATED}</div>
        </header>

        <div className="refund-body">
          <section className="refund-section" aria-labelledby="plans-h">
            <h2 id="plans-h" className="refund-h2">
              One-time trip plans
            </h2>
            <p className="refund-p">
              A trip plan has three stages: your details, the research, and delivery on your private
              link. What you get back depends on where we are when you cancel.
            </p>
            <div className="refund-stages">
              {PLAN_STAGES.map((s) => (
                <div key={s.when} className="refund-stage">
                  <div className="refund-stage-when">{s.when}</div>
                  <p className="refund-stage-what">{s.what}</p>
                </div>
              ))}
            </div>
            <p className="refund-p" style={{ marginTop: 24 }}>
              &ldquo;Materially wrong&rdquo; means an error of ours that changes the trip: a place
              that had closed before we wrote the plan, a route that did not exist, dates we got
              wrong. It does not mean a change a provider made after delivery, a preference we were
              not told about, or a place you did not enjoy. If we miss the delivery date we agreed
              with you, that is on us, and you may cancel for a full refund.
            </p>
          </section>

          <section className="refund-section" aria-labelledby="club-h">
            <h2 id="club-h" className="refund-h2">
              The Lads Travel Club
            </h2>
            <p className="refund-p">
              A membership is a year of plans. The year starts the day your first trip begins.
            </p>
            <div className="refund-stages">
              {CLUB_STAGES.map((s) => (
                <div key={s.when} className="refund-stage">
                  <div className="refund-stage-when">{s.when}</div>
                  <p className="refund-stage-what">{s.what}</p>
                </div>
              ))}
            </div>
            <p className="refund-p" style={{ marginTop: 24 }}>
              A plan delivered to a member that is materially wrong by our error is treated the same
              way as a one-time plan: we fix it, and if we cannot, we refund that plan.
            </p>
          </section>

          <section className="refund-section" aria-labelledby="how-h">
            <h2 id="how-h" className="refund-h2">
              How to ask
            </h2>
            <ul className="refund-list">
              <li>
                Email <a href="mailto:brady@ladstravel.com">brady@ladstravel.com</a> from the
                address you used to buy. Tell us what you bought and that you want to cancel. You do
                not have to give a reason, though we welcome one.
              </li>
              <li>We confirm the refund by email within two business days.</li>
              <li>
                Refunds are issued through Stripe to the payment method you used. They usually
                arrive within 5 to 10 business days, depending on your bank or card issuer. We
                cannot refund to a different card or account.
              </li>
              <li>
                A refund is for the amount you paid us. We cannot refund anything you paid to an
                airline, a hotel, an operator or any other provider. Those bookings are between you
                and them, under their rules.
              </li>
            </ul>
          </section>

          <section className="refund-section" aria-labelledby="chargebacks-h">
            <h2 id="chargebacks-h" className="refund-h2">
              Chargebacks
            </h2>
            <p className="refund-p">
              Please write to us before you ask your bank or card issuer to reverse a charge. We
              resolve almost everything by email, and a refund from us reaches you faster than a
              dispute does. If a chargeback is opened on an order we have already refunded, or where
              a plan has been delivered as agreed, we will respond to it with our records.
            </p>
          </section>

          <section className="refund-section refund-contact" aria-labelledby="contact-h">
            <h2 id="contact-h" className="refund-h2">
              Questions
            </h2>
            <p className="refund-p">
              Anything unclear goes to{' '}
              <a href="mailto:brady@ladstravel.com">brady@ladstravel.com</a>. A founder reads it.
              See also our <Link to="/terms">Terms of Service</Link> and{' '}
              <Link to="/privacy">Privacy Policy</Link>.
            </p>
            <p className="refund-back">
              <Link to="/">&larr; Back to The Lads Travel Co.</Link>
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  )
}
