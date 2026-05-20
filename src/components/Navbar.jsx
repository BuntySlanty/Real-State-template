import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Buy', targetId: 'properties' },
  { label: 'Rent', targetId: 'search' },
  { label: 'Sell', targetId: 'contact' },
  { label: 'Projects', targetId: 'categories' },
  { label: 'Contact', targetId: 'contact' }
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (e, targetId) => {
    e.preventDefault()
    setIsOpen(false)
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    setIsOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const textTone = isScrolled ? 'text-soft-black' : 'text-white'

  return (
    <motion.nav
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-[100] py-3"
      aria-label="Primary navigation"
    >
      <div
        className={`content-shell flex min-h-[72px] items-center justify-between rounded-full border px-4 transition-all duration-300 sm:px-5 md:px-6 lg:px-8 ${
          isScrolled
            ? 'border-black/10 bg-white/88 text-soft-black shadow-[0_18px_60px_rgba(0,0,0,0.12)] backdrop-blur-xl'
            : 'border-white/22 bg-white/8 text-white shadow-[0_18px_55px_rgba(0,0,0,0.18)] backdrop-blur-md'
        }`}
      >
        <a
          href="#hero"
          onClick={handleLogoClick}
          className={`flex min-w-0 flex-col leading-none ${textTone}`}
          aria-label="EstateNova home"
        >
          <span className="text-[20px] font-extrabold tracking-[-0.03em] md:text-[22px]">EstateNova</span>
          <span className={`mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.2em] sm:block ${isScrolled ? 'text-muted-gray' : 'text-white/58'}`}>
            Verified Properties
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navLinks.map(({ label, targetId }) => (
            <a
              key={label}
              href={`#${targetId}`}
              onClick={(e) => handleLinkClick(e, targetId)}
              className={`relative text-[13px] font-bold transition-colors duration-200 ${
                isScrolled ? 'text-soft-black/72 hover:text-soft-black' : 'text-white/78 hover:text-white'
              }`}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className={`rounded-full px-5 py-3 text-[13px] font-bold transition-colors ${
              isScrolled ? 'text-soft-black hover:bg-black/5' : 'text-white hover:bg-white/10'
            }`}
          >
            Login
          </a>
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
          className={`rounded-full px-5 py-3 text-[13px] font-extrabold transition-all duration-200 hover:-translate-y-0.5 ${
              isScrolled ? 'bg-black text-white shadow-[0_12px_30px_rgba(0,0,0,0.16)]' : 'bg-white text-black shadow-[0_14px_34px_rgba(0,0,0,0.22)]'
            }`}
          >
            Post Property
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors lg:hidden ${
            isScrolled ? 'bg-black text-white' : 'bg-white text-black'
          }`}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            className="content-shell mt-3 border border-white/12 bg-black/94 p-5 text-white shadow-[0_28px_70px_rgba(0,0,0,0.36)] backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col">
              {navLinks.map(({ label, targetId }) => (
                <a
                  key={label}
                  href={`#${targetId}`}
                  onClick={(e) => handleLinkClick(e, targetId)}
                  className="border-b border-white/10 py-4 text-[20px] font-bold"
                >
                  {label}
                </a>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, 'contact')}
                className="rounded-full border border-white/18 px-5 py-3 text-center text-[14px] font-bold"
              >
                Login
              </a>
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, 'contact')}
                className="rounded-full bg-white px-5 py-3 text-center text-[14px] font-extrabold text-black"
              >
                Post Property
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
