import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SearchPanel from './components/SearchPanel'
import IntroSection from './components/IntroSection'
import OfferSection from './components/OfferSection'
import CategorySection from './components/CategorySection'
import RecommendedProperties from './components/RecommendedProperties'
import StatsSection from './components/StatsSection'
import TrustSection from './components/TrustSection'
import CitySection from './components/CitySection'
import ContactSection from './components/ContactSection'
import DownloadBanner from './components/DownloadBanner'
import Footer from './components/Footer'

function App() {
  const [showScroll, setShowScroll] = useState(false)

  useEffect(() => {
    const checkScrollTop = () => setShowScroll(window.scrollY > 420)
    checkScrollTop()
    window.addEventListener('scroll', checkScrollTop, { passive: true })
    return () => window.removeEventListener('scroll', checkScrollTop)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-off-white font-sans text-text-dark">
        <Navbar />
        <main>
          <Hero />
          <SearchPanel />
          <IntroSection />
          <OfferSection />
          <CategorySection />
          <RecommendedProperties />
          <StatsSection />
          <TrustSection />
          <CitySection />
          <ContactSection />
          <DownloadBanner />
        </main>
        <Footer />

        <AnimatePresence>
          {showScroll && (
            <motion.button
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.24 }}
              onClick={scrollToTop}
              className="fixed bottom-6 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black text-white shadow-[0_18px_48px_rgba(0,0,0,0.28)] transition-transform duration-200 hover:-translate-y-0.5 md:bottom-8 md:right-8"
              aria-label="Scroll to top"
            >
              <ArrowUp size={18} aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
