import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  const scrollToSearch = () => {
    const element = document.getElementById('search')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="relative w-full min-h-[100svh] overflow-hidden bg-[#101010]">
      <div
        className="absolute inset-0 bg-cover bg-center scale-[1.03]"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1900&auto=format&fit=crop')` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.36)_0%,rgba(0,0,0,0.10)_36%,rgba(0,0,0,0.58)_100%)]" />

      <motion.h1
        initial={{ opacity: 0, y: 90, scale: 0.92 }}
        animate={{ opacity: 0.72, y: 0, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-x-0 top-[20vh] z-10 text-center text-white font-bold uppercase leading-none tracking-[-0.01em] text-[18vw] md:text-[14vw] select-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.18)]"
      >
        DreamHomes
      </motion.h1>

      <div className="absolute inset-x-0 bottom-8 md:bottom-12 z-30 flex items-end justify-between px-4 md:px-10 lg:px-[80px] pointer-events-none">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          onClick={scrollToSearch}
          className="pointer-events-auto ml-3 md:ml-0 h-[48px] rounded-full border border-white/70 bg-black/20 px-5 md:px-7 text-white font-bold text-[15px] shadow-[0_18px_35px_rgba(0,0,0,0.25)] backdrop-blur-sm hover:bg-white hover:text-[#111111] transition-colors cursor-pointer flex items-center gap-2"
        >
          Explore <ArrowRight size={18} aria-hidden="true" />
        </motion.button>

        <motion.div
          initial={{ opacity: 0, x: 55, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="hidden md:grid pointer-events-auto grid-cols-[120px_1fr] gap-4 w-[370px] rounded-[26px] bg-white/86 p-4 shadow-[0_24px_65px_rgba(0,0,0,0.22)] backdrop-blur-md animate-float"
        >
          <img
            src="https://images.unsplash.com/photo-1548013146-72479768bada?w=320&auto=format&fit=crop"
            alt="City landmark"
            className="h-[96px] w-full rounded-[18px] object-cover"
          />
          <div className="flex flex-col justify-center">
            <h2 className="text-[17px] font-bold leading-[1.15] text-[#111111]">
              Real Estate in Popular Cities
            </h2>
            <p className="mt-2 text-[11px] leading-[1.45] text-[#666666]">
              Explore verified listings, city trends, and polished demo interactions.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
