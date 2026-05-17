import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Buyers', targetId: 'buyers' },
  { label: 'Tenants', targetId: 'tenants' },
  { label: 'Owners', targetId: 'owners' },
  { label: 'Dealers', targetId: 'dealers' }
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToTop = (e) => {
    e.preventDefault()
    setIsOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleLinkClick = (e, targetId) => {
    e.preventDefault()
    setIsOpen(false)
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-4 pt-4 md:px-10 lg:px-[80px] pointer-events-none">
      <div className="mx-auto max-w-[1280px] h-[62px] rounded-full border border-white/25 bg-[#0B0B0D]/45 text-white backdrop-blur-xl shadow-[0_18px_55px_rgba(0,0,0,0.18)] pointer-events-auto">
        <div className="h-full flex items-center justify-between px-6 md:px-7">
          <a href="#hero" onClick={scrollToTop} className="flex items-center text-[20px] md:text-[22px] font-bold leading-none tracking-tight">
            <span>DreamHomes</span>
          </a>

          <div className="hidden md:flex items-center gap-9">
            {navLinks.map(({ label, targetId }) => (
              <a
                key={label}
                href={`#${targetId}`}
                onClick={(e) => handleLinkClick(e, targetId)}
                className="text-[13px] font-semibold text-white/85 relative group hover:text-white transition-colors duration-200"
              >
                {label}
                <span className="absolute left-0 -bottom-[5px] w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              disabled
              title="Log in is not available in this demo"
              className="text-[13px] text-white border border-white/55 rounded-full px-[22px] py-[9px] opacity-90 cursor-not-allowed"
            >
              Log In
            </button>
            <button
              type="button"
              disabled
              title="Sign up is not available in this demo"
              className="bg-black text-white text-[13px] font-bold px-[24px] py-[10px] rounded-full shadow-[0_12px_24px_rgba(0,0,0,0.25)] opacity-95 cursor-not-allowed"
            >
              Sign Up
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white z-[101] cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            id="mobile-menu"
            className="md:hidden mt-3 mx-auto max-w-[1280px] rounded-[28px] border border-white/20 bg-[#0B0B0D]/90 text-white backdrop-blur-xl shadow-2xl py-4 px-5 flex flex-col gap-3 pointer-events-auto"
          >
            {navLinks.map(({ label, targetId }) => (
              <a
                key={label}
                href={`#${targetId}`}
                onClick={(e) => handleLinkClick(e, targetId)}
                className="text-[15px] font-semibold py-3 border-b border-white/10"
              >
                {label}
              </a>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                disabled
                title="Log in is not available in this demo"
                className="text-center text-[14px] text-white border border-white/40 rounded-full py-[10px] opacity-75 cursor-not-allowed"
              >
                Log In
              </button>
              <button
                type="button"
                disabled
                title="Sign up is not available in this demo"
                className="text-center bg-white text-[#111111] text-[14px] font-bold rounded-full py-[10px] opacity-85 cursor-not-allowed"
              >
                Sign Up
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
