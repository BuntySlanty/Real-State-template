import { useState, useEffect } from 'react'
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
    <div className="min-h-screen bg-[#F5F5F5] font-sans text-[#1A1A1A]">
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
          className="fixed bottom-8 right-8 w-10 h-10 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center shadow-lg hover:bg-[#E8532A] transition-colors z-50 cursor-pointer"
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
    </div>
  )
}

export default App
