import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { easeOut } from '../utils/motion'

const heroBackground = '/hero-bg.jpg'
const heroHouse = '/hero-house.png'

export default function Hero() {
  const { scrollY } = useScroll()
  const backgroundY = useTransform(scrollY, [0, 760], [0, 72])

  return (
    <section id="hero" className="relative isolate min-h-[100svh] overflow-hidden bg-black text-white">
      <motion.div
        className="hero-image-reveal absolute inset-0 -z-30 bg-cover bg-center"
        style={{
          y: backgroundY,
          scale: 1.06,
          backgroundImage: `url('${heroBackground}')`
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.24)_50%,rgba(0,0,0,0.7)_100%)]" />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.02)_45%,rgba(0,0,0,0.8)_100%)]" />

      <motion.h1
        initial={{ opacity: 0, y: 180 }}
        animate={{ opacity: 1, y: -30 }}
        transition={{ duration: 1.85, delay: 0.28, ease: easeOut }}
        className="hero-brand-title pointer-events-none absolute inset-x-0 z-10 mx-auto select-none text-center font-extrabold leading-none tracking-normal text-white/90"
      >
        EstateNova
      </motion.h1>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center"
        aria-hidden="true"
      >
        <img
          src={heroHouse}
          alt=""
          className="hero-house h-auto max-w-none object-contain object-bottom"
        />
      </div>

      <a
        href="#search"
        className="hero-explore-button absolute z-30 inline-flex min-h-[54px] w-fit items-center justify-center gap-2 rounded-full border border-white/18 bg-black/42 px-6 text-[14px] font-extrabold text-white shadow-[0_18px_48px_rgba(0,0,0,0.32)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-black"
      >
        Explore <ArrowRight size={17} aria-hidden="true" />
      </a>
    </section>
  )
}
