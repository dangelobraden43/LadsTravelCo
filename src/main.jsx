import React, { Suspense, lazy, useState, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import App from './App'
import { IMAGES, BATCH3_IMAGES, HERO_IMAGES as PHOTO_HEROES } from './images-paths'
import { HelmetProvider } from 'react-helmet-async'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { reportWebVitals } from './utils/vitals'
import RouteBoundary from './RouteBoundary'
import Clarity from '@microsoft/clarity'
import './index.css'

const FrameworkPage = lazy(() => import('./FrameworkPage'))
const ExplorePage = lazy(() => import('./ExplorePage'))
/* AdventurePage and WhenPage were deleted Dec 14 2026. AdventurePage had been
   lazy-imported with no <Route> since /adventure started redirecting (the
   PlanPage pattern below, again); WhenPage was out of the nav and carried
   seasonal copy nobody maintained. /when now redirects to /2027. */
/* PlanPage was lazily imported HERE while having no <Route> of its own —
   /plan has redirected to / since the May 31 rebrand. The import kept the
   whole PlanPage -> SystemSection -> TravelWindows tree alive in the bundle,
   reachable by nobody, holding 47 hand-typed fares and a retired
   destination. Deleted Sept 24 2026; git history preserves it. */
const LadsPage = lazy(() => import('./LadsPage'))
// GiftPage (/gift/michigan, Apr 15 2026) retired Sept 29 2026 by Brady in favor of /local.
const ClubPage = lazy(() => import('./ClubPage'))
const PricingPage = lazy(() => import('./PricingPage'))
const TermsPage = lazy(() => import('./TermsPage'))
const RefundPage = lazy(() => import('./RefundPage'))
const NotFoundPage = lazy(() => import('./NotFoundPage'))
const PlanYourTrip = lazy(() => import('./PlanYourTrip'))
const ChristmasMarketsPage = lazy(() => import('./ChristmasMarketsPage'))
const DealsPage = lazy(() => import('./DealsPage'))
const ParksMapPage = lazy(() => import('./ParksMapPage'))
const BucketListPage = lazy(() => import('./BucketListPage'))
const Schedule2027Page = lazy(() => import('./Schedule2027Page'))
const LocalPage = lazy(() => import('./LocalPage'))
const PrivacyPage = lazy(() => import('./PrivacyPage'))
/* /checkout (Dec 25 2026): the Stripe door a founder links from a proposal, and
   where Stripe sends the buyer back. Prices live in the Stripe dashboard. */
const CheckoutPage = lazy(() => import('./CheckoutPage'))
// ShopPage stays in src/ but is not routed while the Shopify store is suspended (Sept 29 2026).
/* Peru is NOT one of the DESTINATIONS slugs below. Those go through
   LazyFramework, which expects a data file with a default export, and
   src/data/peru.js deliberately has none - it is day anchors and saved
   places, not a framework object. Peru gets its own page component. */
const PeruPage = lazy(() => import('./PeruPage'))

Clarity.init('wbqqkbsekh')

const HERO_IMAGES = {
  dublin: IMAGES.cliffs,
  spain: IMAGES.sagrada,
  rome: IMAGES.colosseum,
  australia: IMAGES.opera,
  iceland: IMAGES.iceland,
  prague: IMAGES.stvitus,
  vienna: PHOTO_HEROES.schonbrunnPalaceGardensVienna,
  munich: BATCH3_IMAGES.munichMarienplatz,
}

function LazyFramework({ slug }) {
  const [data, setData] = useState(null)

  useEffect(() => {
    setData(null)
    import(`./data/${slug}.js`).then((mod) => setData(mod.default))
  }, [slug])

  if (!data) {
    return (
      <div
        style={{
          background: '#141210',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            letterSpacing: 3,
            color: '#d4a843',
          }}
        >
          LOADING...
        </span>
      </div>
    )
  }

  return <FrameworkPage data={data} heroImg={HERO_IMAGES[slug]} />
}

const DESTINATIONS = [
  'dublin',
  'spain',
  'rome',
  'australia',
  'iceland',
  'prague',
  'vienna',
  'munich',
  'michigan',
]

ReactDOM.createRoot(document.getElementById('root')).render(
  <HelmetProvider>
    <BrowserRouter>
      <Suspense fallback={<div style={{ background: '#141210', height: '100vh' }} />}>
        <RouteBoundary>
          <Routes>
            <Route path="/" element={<App />} />
            {/* Four-collection spine */}
            <Route path="/global" element={<ExplorePage />} />
            <Route path="/outdoors" element={<ParksMapPage />} />
            <Route path="/outdoors/parks" element={<Navigate to="/outdoors" replace />} />
            <Route path="/bucket-list" element={<BucketListPage />} />
            <Route path="/2027" element={<Schedule2027Page />} />
            <Route path="/local" element={<LocalPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/checkout/success" element={<CheckoutPage success />} />
            <Route path="/shop" element={<Navigate to="/" replace />} />
            <Route path="/peru" element={<PeruPage />} />
            {/* /club — the Travel Club interest list. Was /join from Sept 17 to
                Dec 14 2026; renamed when the Club became its own nav item. */}
            <Route path="/club" element={<ClubPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/refunds" element={<RefundPage />} />
            <Route path="/join" element={<Navigate to="/club" replace />} />
            <Route path="/plan-your-trip" element={<PlanYourTrip />} />
            <Route path="/christmas-markets" element={<ChristmasMarketsPage />} />
            <Route path="/deals" element={<DealsPage />} />
            <Route path="/plan-your-trip/join/:invite" element={<PlanYourTrip companion />} />
            {/* Kept reachable (out of nav) */}
            <Route path="/lads" element={<LadsPage />} />
            <Route path="/when" element={<Navigate to="/2027" replace />} />
            {/* Poland retired Dec 14 2026 (Brady: the founders have not been). */}
            <Route path="/poland" element={<Navigate to="/global" replace />} />
            <Route path="/gift/*" element={<Navigate to="/local" replace />} />
            {/* Old-path redirects */}
            <Route path="/explore" element={<Navigate to="/global" replace />} />
            <Route path="/adventure" element={<Navigate to="/outdoors" replace />} />
            <Route path="/plan" element={<Navigate to="/" replace />} />
            <Route path="/story" element={<Navigate to="/" replace />} />
            {/* /good-news graduated INTO /local on Sept 2 2026 — the map is
                now the hero of /local rather than an unlinked noindex page.
                Same retirement pattern as /explore and /adventure. The
                permanent redirect also lives in vercel.json for direct hits. */}
            <Route path="/good-news" element={<Navigate to="/local" replace />} />
            {DESTINATIONS.map((slug) => (
              <Route key={slug} path={`/${slug}`} element={<LazyFramework slug={slug} />} />
            ))}
            {/* Anything else used to render a blank dark page: there was no
                catch-all. A direct hit still gets Vercel's own 404 (no SPA
                fallback rewrite), which is correct for search engines. */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </RouteBoundary>
      </Suspense>
      <Analytics />
      <SpeedInsights />
    </BrowserRouter>
  </HelmetProvider>
)

reportWebVitals()
