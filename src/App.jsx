import { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SearchPanel from './components/SearchPanel'
import OfferSection from './components/OfferSection'
import CitySection from './components/CitySection'
import RecommendedProperties from './components/RecommendedProperties'
import ContactSection from './components/ContactSection'
import DownloadBanner from './components/DownloadBanner'
import Footer from './components/Footer'

function App() {
  const [showScroll, setShowScroll] = useState(false)

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.scrollY > 300) {
        setShowScroll(true)
      } else if (showScroll && window.scrollY <= 300) {
        setShowScroll(false)
      }
    }
    window.addEventListener('scroll', checkScrollTop)
    return () => window.removeEventListener('scroll', checkScrollTop)
  }, [showScroll])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#F4F6F8] font-sans text-[#111111]">
      <Navbar />
      <Hero />
      <SearchPanel />
      <OfferSection />
      <CitySection />
      <RecommendedProperties />
      <ContactSection />
      <DownloadBanner />
      <Footer />

      {/* Scroll to Top Button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-11 h-11 rounded-full bg-[#111111] text-white flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.24)] hover:bg-[#E8532A] transition-colors z-50 cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

export default App
