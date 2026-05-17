import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = ['Buyers', 'Tenants', 'Owners', 'Dealers']

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToTop = (e) => {
    e.preventDefault()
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
    <nav className="fixed top-0 left-0 right-0 z-[100] h-[60px] bg-[#FFFFFF] border-b border-[#EEEEEE] flex items-center px-6 md:px-[80px]">
      <div className="w-full flex items-center justify-between">
        {/* Logo */}
        <a href="#" onClick={scrollToTop} className="flex items-center text-[20px] font-bold leading-none">
          <span className="text-[#1A1A1A]">DreamHomes</span>
          <span className="text-[#E8532A] ml-1">Lahore</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const targetId = link.toLowerCase()
            return (
              <a
                key={link}
                href={`#${targetId}`}
                onClick={(e) => handleLinkClick(e, targetId)}
                className="text-[13px] text-[#1A1A1A] relative group hover:text-[#E8532A] transition-colors duration-200"
              >
                {link}
                <span className="absolute left-0 -bottom-[4px] w-0 h-[2px] bg-[#E8532A] transition-all duration-300 group-hover:w-full"></span>
              </a>
            )
          })}
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-[13px] text-[#1A1A1A] border border-[#1A1A1A] rounded-[4px] px-[16px] py-[6px] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer">
            Log In
          </button>
          <button className="bg-[#E8532A] text-white text-[13px] font-bold px-[16px] py-[6px] rounded-[4px] hover:bg-[#CC4420] transition-colors cursor-pointer">
            Sign Up
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#1A1A1A] z-[101] cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden absolute top-[60px] left-0 right-0 bg-white border-b border-[#EEEEEE] shadow-lg py-4 px-6 flex flex-col gap-4 z-[90]"
          >
            {navLinks.map((link) => {
              const targetId = link.toLowerCase()
              return (
                <a
                  key={link}
                  href={`#${targetId}`}
                  onClick={(e) => handleLinkClick(e, targetId)}
                  className="text-[15px] text-[#1A1A1A] font-medium py-2 border-b border-[#EEEEEE]"
                >
                  {link}
                </a>
              )
            })}
            <div className="flex flex-col gap-3 mt-2">
              <button className="w-full text-center text-[14px] text-[#1A1A1A] border border-[#1A1A1A] rounded-[4px] py-[8px] cursor-pointer">
                Log In
              </button>
              <button className="w-full text-center bg-[#E8532A] text-white text-[14px] font-bold rounded-[4px] py-[8px] cursor-pointer">
                Sign Up
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
