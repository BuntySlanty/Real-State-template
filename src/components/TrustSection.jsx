import { motion } from 'framer-motion'
import { BadgeCheck, Scale, UsersRound } from 'lucide-react'
import { fadeUp, staggerChildren, viewportOnce } from '../utils/motion'

const trustCards = [
  {
    icon: BadgeCheck,
    title: 'Verified Listings',
    description: 'Every featured listing is checked for basic ownership, agent identity, location clarity, and useful property details.'
  },
  {
    icon: Scale,
    title: 'Transparent Pricing',
    description: 'Clear sale and rent expectations help you compare neighborhoods without chasing vague or outdated quotes.'
  },
  {
    icon: UsersRound,
    title: 'Trusted Agent Network',
    description: 'Connect with responsive real-estate professionals who understand local areas, documentation, and inquiry handling.'
  }
]

export default function TrustSection() {
  return (
    <section className="section-spacing bg-off-white">
      <div className="content-shell">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-[760px] text-center"
        >
          <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-muted-gray">Trust</p>
          <h2 className="mt-4 text-[38px] font-extrabold leading-[1] tracking-[-0.045em] text-text-dark md:text-[56px]">
            Built for trust, speed, and clarity.
          </h2>
        </motion.div>

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {trustCards.map(({ icon: Icon, title, description }) => (
            <motion.article
              key={title}
              variants={fadeUp}
              className="min-h-[300px] rounded-[24px] border border-light-border bg-white p-6 shadow-[0_24px_65px_rgba(0,0,0,0.05)] md:p-7"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-white">
                <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="mt-8 text-[26px] font-extrabold tracking-[-0.04em] text-soft-black">
                {title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.8] text-muted-gray">
                {description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
