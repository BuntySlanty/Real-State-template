import { motion } from 'framer-motion'
import { BadgeCheck, MapPinned } from 'lucide-react'
import { introImage } from '../data/siteData'
import { fadeLeft, fadeRight, viewportOnce } from '../utils/motion'

export default function IntroSection() {
  return (
    <section className="section-spacing bg-off-white">
      <div className="content-shell grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-[620px]"
        >
          <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-muted-gray">
            EstateNova Advantage
          </p>
          <h2 className="mt-4 text-[38px] font-extrabold leading-[0.98] tracking-[-0.045em] text-text-dark md:text-[52px] lg:text-[62px]">
            A better way to discover your next property.
          </h2>
          <p className="mt-6 text-[16px] leading-[1.85] text-muted-gray md:text-[18px]">
            EstateNova helps buyers, tenants, owners, and real-estate agents move faster with verified listings, location context, and simple ways to contact trusted sellers across Pakistan's leading cities.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[20px] border border-light-border bg-white p-5 md:p-6">
              <BadgeCheck size={22} aria-hidden="true" />
              <h3 className="mt-4 text-[18px] font-extrabold text-soft-black">Verified inventory</h3>
              <p className="mt-2 text-[14px] leading-[1.7] text-muted-gray">
                Listings are reviewed for agent identity, location clarity, and core property details.
              </p>
            </div>
            <div className="rounded-[20px] border border-light-border bg-white p-5 md:p-6">
              <MapPinned size={22} aria-hidden="true" />
              <h3 className="mt-4 text-[18px] font-extrabold text-soft-black">City-level context</h3>
              <p className="mt-2 text-[14px] leading-[1.7] text-muted-gray">
                Compare neighborhoods, budgets, and property formats before you make an inquiry.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative"
        >
          <div className="overflow-hidden rounded-[28px] shadow-[0_30px_90px_rgba(0,0,0,0.14)]">
            <img
              src={introImage}
              alt="Premium modern home interior with warm natural light"
              width="1400"
              height="980"
              loading="lazy"
              className="aspect-[1.22/1] w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
            />
          </div>
          <div className="absolute bottom-4 left-4 max-w-[260px] rounded-[20px] border border-white/65 bg-white/90 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.16)] backdrop-blur-md sm:bottom-5 sm:left-5 sm:p-5">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-muted-gray">
              Verified by local agents
            </p>
            <p className="mt-2 text-[24px] font-extrabold leading-tight tracking-[-0.03em] text-soft-black">
              Faster checks. Cleaner decisions.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
