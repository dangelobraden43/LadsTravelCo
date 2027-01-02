import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { siteUrl } from './utils/site.js'
import { Nav } from './App'
import Footer from './Footer'
import './TermsPage.css'

/* /terms: Terms of Service.
 *
 * DRAFT FOR ATTORNEY REVIEW (Brady approved drafting Dec 14 2026). The open
 * decisions this page rests on are listed in internal/launch-prep/legal-questions.md.
 *
 * Copy rules: no prices or amounts (prices live in Stripe), never "free", no
 * insurance beyond the one line saying we do not sell or advise on it, no
 * charity, plain short sentences. The register for the founders' own travel
 * is "from our own trips / visited / researched". */

const UPDATED = 'January 2, 2027'

const SECTIONS = [
  ['who', 'Who we are'],
  ['plan', 'What a plan is, and what it is not'],
  ['who-can-buy', 'Who can buy'],
  ['ordering', 'Ordering and payment'],
  ['delivery', 'Delivery'],
  ['club', 'The Lads Travel Club'],
  ['refunds', 'Refunds and cancellation'],
  ['you', 'Your responsibilities'],
  ['content', 'Our content and your licence'],
  ['links', 'Third-party links and affiliate disclosure'],
  ['disclaimers', 'Disclaimers'],
  ['liability', 'Limitation of liability'],
  ['changes', 'Changes to these terms'],
  ['law', 'Governing law'],
  ['contact', 'Contact'],
]

function Section({ id, n, title, children }) {
  return (
    <section className="terms-section" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="terms-h2">
        <span className="terms-num">{String(n).padStart(2, '0')}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

export default function TermsPage() {
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [])

  const num = (id) => SECTIONS.findIndex(([s]) => s === id) + 1

  return (
    <>
      <Helmet>
        <title>Terms of Service | The Lads Travel Co.</title>
        <meta
          name="description"
          content="The terms for buying a trip plan or a Lads Travel Club membership from The Lads Travel Co., LLC. Plain language: what you get, what we do not do, and how payment and refunds work."
        />
        <link rel="canonical" href={siteUrl('/terms')} />
      </Helmet>

      <Nav scrolled={true} />

      <main className="terms-page">
        <header className="terms-hero">
          <div className="terms-eyebrow">TERMS OF SERVICE</div>
          <h1 className="terms-h1">
            What you are buying, <em>and what we promise.</em>
          </h1>
          <p className="terms-lede">
            These terms cover ladstravel.com and everything we sell on it. They are written in plain
            language on purpose. If something here is unclear, write to us before you buy and we
            will answer.
          </p>
          <div className="terms-date">Last updated {UPDATED}</div>
        </header>

        <nav className="terms-contents" aria-label="Contents">
          <div className="terms-contents-h">Contents</div>
          <ol>
            {SECTIONS.map(([id, title]) => (
              <li key={id}>
                <a href={`#${id}`}>{title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="terms-body">
          <Section id="who" n={num('who')} title="Who we are">
            <p className="terms-p">
              The Lads Travel Co., LLC is a Michigan limited liability company run by its two
              founders, Brady and Dawson. In these terms, &ldquo;we&rdquo;, &ldquo;us&rdquo; and
              &ldquo;the Lads&rdquo; mean the company. &ldquo;You&rdquo; means the person who places
              an order or uses the site.
            </p>
            <p className="terms-p">
              By using ladstravel.com or buying anything from us, you agree to these terms and to
              our <Link to="/privacy">Privacy Policy</Link>. If you do not agree, please do not buy
              from us.
            </p>
          </Section>

          <Section id="plan" n={num('plan')} title="What a plan is, and what it is not">
            <p className="terms-p">
              We sell research and planning. A trip plan is a written plan for your group, your
              dates and your budget. We research it, we draw on our own trips where we have visited,
              and we say on the page which is which. The plan is delivered on a private web link
              made for you.
            </p>
            <p className="terms-p">
              A plan is <strong>not</strong> any of these things:
            </p>
            <ul className="terms-list">
              <li>
                <strong>A booking.</strong> We do not book, sell or resell flights, stays, tours,
                tickets or transport. You book every part of your trip yourself, with the providers
                you choose. We never hold your travel money.
              </li>
              <li>
                <strong>A travel agency service.</strong> We are not a travel agent, tour operator
                or seller of travel. We do not act for any airline, hotel, operator or venue.
              </li>
              <li>
                <strong>Insurance.</strong> We do not sell or advise on travel insurance.
              </li>
              <li>
                <strong>Legal, medical, safety or visa advice.</strong> Where a plan mentions entry
                rules, health steps or local laws, it is a pointer to the official source, not
                advice. Confirm it with the government or provider concerned.
              </li>
            </ul>
            <p className="terms-p">
              Travel information changes. Opening hours, prices set by others, routes, rules and
              events can all move after we write a plan, and sometimes between our re-check and your
              departure. Confirm anything that matters with the provider before you book or set out.
            </p>
          </Section>

          <Section id="who-can-buy" n={num('who-can-buy')} title="Who can buy">
            <p className="terms-p">
              You must be at least 18 years old to buy from us. By placing an order you confirm that
              you are, and that you have the right to use the payment method you give. A plan can
              cover a group of up to six people. The person who places the order is our customer and
              is responsible for sharing the plan with their group.
            </p>
          </Section>

          <Section id="ordering" n={num('ordering')} title="Ordering and payment">
            <p className="terms-p">
              Payment is taken by Stripe through Stripe Checkout. Stripe handles your card and
              payment details. We never see or store your card number. The price of what you are
              buying is shown on the checkout page before you pay, together with any taxes that
              apply to your order. The amount you confirm there is the amount you pay.
            </p>
            <p className="terms-p">
              Your order is accepted when Stripe confirms the payment and we send you a
              confirmation. If a payment fails or is reversed, no order exists and nothing is owed
              by either side. Stripe&rsquo;s own terms apply to the payment itself.
            </p>
            <p className="terms-p">
              Trip plans are sold one at a time by trip length. Each plan includes the written plan
              on a private link, one round of changes, and a re-check ten days before you leave. The
              Club is sold as a yearly membership and is described in section {num('club')}.
            </p>
          </Section>

          <Section id="delivery" n={num('delivery')} title="Delivery">
            <ul className="terms-list">
              <li>
                <strong>Your details.</strong> We plan from what you tell us in the trip form and by
                email: your group, your dates, your budget and what you want from the trip. You may
                ask for a call, but you do not need one.
              </li>
              <li>
                <strong>The start and the delivery date.</strong> We agree the delivery date with
                you by email, and we email you on the day we start the research. It depends on the
                trip and on how soon you leave. If we cannot deliver by the date we agreed, we tell
                you as soon as we know and you may cancel for a full refund.
              </li>
              <li>
                <strong>The private link.</strong> The plan is delivered as a web page at a private
                address made for you. Keep the address to your group. Anyone with the address can
                read the plan.
              </li>
              <li>
                <strong>One round of changes.</strong> After delivery you may ask for one round of
                changes within the scope of the trip you described to us. A different destination,
                different dates or a much larger group is a new plan, not a change.
              </li>
              <li>
                <strong>The ten-day re-check.</strong> About ten days before you leave we read the
                plan again, check what we can against the providers&rsquo; own pages, and tell you
                what has moved. It is a re-check of our plan, not a guarantee about any provider.
              </li>
            </ul>
            <p className="terms-p">
              We need you to answer in reasonable time. If we cannot reach you for details we need,
              delivery waits until we can.
            </p>
          </Section>

          <Section id="club" n={num('club')} title="The Lads Travel Club">
            <p className="terms-p">
              The Lads Travel Club is a yearly membership. A membership includes a set number of
              trip plans, three or six depending on the option you choose at checkout, each with
              everything a one-time plan includes. Members also receive a monthly note from us,
              notes on points and miles as they relate to their trips, and a reply to any message
              within two business days.
            </p>
            <ul className="terms-list">
              <li>
                <strong>When the year starts.</strong> Your membership year starts on the day your
                first trip begins. Until then you are a member and can ask for your first plan, but
                the clock is not running.
              </li>
              <li>
                <strong>Unused plans.</strong> Plans are for the membership year. They do not roll
                over to the next year unless we agree to that with you in writing.
              </li>
              <li>
                <strong>Extra plans.</strong> If you use all your plans and want another in the same
                year, you can buy one at the member rate shown at checkout.
              </li>
              <li>
                <strong>Points and miles.</strong> Our notes are facts about programmes and how they
                work. They are never a recommendation to open a card, an account or any other
                financial product. Decide that with your own adviser.
              </li>
              <li>
                <strong>Renewal.</strong> We write to you before your membership year ends. We tell
                you the renewal date and the amount in advance, and you can cancel before it renews.
              </li>
              <li>
                <strong>Cancelling.</strong> You can cancel at any time by email. What you are owed
                when you cancel is set out in our{' '}
                <Link to="/refunds">Refund and Cancellation Policy</Link>.
              </li>
            </ul>
          </Section>

          <Section id="refunds" n={num('refunds')} title="Refunds and cancellation">
            <p className="terms-p">
              Our <Link to="/refunds">Refund and Cancellation Policy</Link> is part of these terms.
              In short: a one-time plan is fully refundable until we start the research, which we
              tell you by email, and a Club membership is fully refundable in its first 14 days or
              until the first plan is delivered, whichever is later. After that the policy explains
              what applies. Refunds go back to the payment method you used, through Stripe.
            </p>
          </Section>

          <Section id="you" n={num('you')} title="Your responsibilities">
            <ul className="terms-list">
              <li>
                Give us accurate details about your group, your dates and your budget. The plan is
                only as good as what we know.
              </li>
              <li>
                Make and pay for your own bookings. Read each provider&rsquo;s terms, cancellation
                rules and prices before you commit.
              </li>
              <li>
                Check the entry, passport, visa and health rules for everyone in your group with the
                official government sources before you travel.
              </li>
              <li>
                Confirm anything that matters with the provider before you rely on it, especially
                opening hours, prices, and the dates of events.
              </li>
              <li>
                Keep your private plan link within your group and do not publish or resell it.
              </li>
              <li>
                Use the site lawfully. Do not try to break it, scrape it, or get round any part of
                it.
              </li>
            </ul>
          </Section>

          <Section id="content" n={num('content')} title="Our content and your licence">
            <p className="terms-p">
              Everything we write, design and publish, on the site and in your plan, belongs to The
              Lads Travel Co., LLC or to the people who licensed it to us. When you buy a plan you
              receive a personal licence to read it, print it and share it with the people in your
              group for that trip.
            </p>
            <p className="terms-p">
              You may not resell a plan, publish it, offer it as your own, or use it to build a
              competing product or service. You may not copy the site&rsquo;s pages, data or
              research for commercial use without our written permission. Short quotes with a link
              back are welcome.
            </p>
          </Section>

          <Section id="links" n={num('links')} title="Third-party links and affiliate disclosure">
            <p className="terms-p">
              Our pages and plans link to other companies: airlines, hotels, tour operators, venues,
              transport providers and official sources. We do not control those sites and we are not
              responsible for what they do, what they charge or what they publish. Your dealings
              with them are between you and them.
            </p>
            <p className="terms-p">
              Some links to tours and activities are affiliate links through Viator. If you book
              through one, Viator may pay us a commission. It does not change the price you pay and
              it does not change what we recommend. Where a link is an affiliate link, the page says
              so.
            </p>
          </Section>

          <Section id="disclaimers" n={num('disclaimers')} title="Disclaimers">
            <p className="terms-p">
              We work hard to make every plan accurate on the day we deliver it, and we re-check it
              before you leave. Even so, we cannot promise that any fact about a third party will
              still be true when you arrive. Plans and the site are provided as they are, and we
              make no warranty, express or implied, about completeness, accuracy or fitness for a
              particular purpose, beyond what the law does not let us exclude.
            </p>
            <p className="terms-p">
              Travel carries risk. You decide where to go, what to book and what to do, and you take
              part in your trip at your own risk. Nothing on the site or in a plan removes your duty
              to use your own judgement.
            </p>
          </Section>

          <Section id="liability" n={num('liability')} title="Limitation of liability">
            <p className="terms-p">
              To the fullest extent the law allows, our total liability to you for anything arising
              from a plan, a membership or your use of the site is limited to the amount you paid us
              for the product concerned. We are not liable for indirect, incidental, special or
              consequential loss, including lost bookings, lost deposits, travel costs, lost time or
              lost enjoyment, or for anything done or not done by a third party we linked to or
              named.
            </p>
            <p className="terms-p">
              Nothing in these terms limits liability that cannot be limited under the law that
              applies to you, including for fraud, or for death or personal injury caused by our
              negligence.
            </p>
          </Section>

          <Section id="changes" n={num('changes')} title="Changes to these terms">
            <p className="terms-p">
              We may update these terms from time to time. When we do, we change the date at the top
              of this page. The terms in force when you place an order are the ones that apply to
              that order. For a Club membership, we tell members by email before a change takes
              effect for them.
            </p>
          </Section>

          <Section id="law" n={num('law')} title="Governing law">
            <p className="terms-p">
              These terms are governed by the laws of the State of Michigan, United States, without
              regard to its conflict-of-law rules. If a dispute cannot be settled by talking it
              through, it will be heard in the state or federal courts located in Michigan, and both
              of us agree to that. If you live somewhere whose law gives you rights that cannot be
              taken away by agreement, you keep those rights.
            </p>
            <p className="terms-p">
              If any part of these terms is found unenforceable, the rest still applies.
            </p>
          </Section>

          <Section id="contact" n={num('contact')} title="Contact">
            <p className="terms-p">
              The Lads Travel Co., LLC
              <br />
              Michigan, United States
              <br />
              <a href="mailto:brady@ladstravel.com">brady@ladstravel.com</a>
            </p>
            <p className="terms-p">
              A founder reads every message. See also our{' '}
              <Link to="/refunds">Refund and Cancellation Policy</Link> and our{' '}
              <Link to="/privacy">Privacy Policy</Link>.
            </p>
            <p className="terms-back">
              <Link to="/">&larr; Back to The Lads Travel Co.</Link>
            </p>
          </Section>
        </div>
      </main>

      <Footer />
    </>
  )
}
