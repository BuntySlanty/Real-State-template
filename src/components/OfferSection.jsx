import { motion } from 'framer-motion'
import { ArrowUpRight, Building2, Home, KeyRound, Map } from 'lucide-react'
import { fadeUp, staggerChildren, viewportOnce } from '../utils/motion'

const services = [
  {
    icon: Home,
    title: 'Buy a Home',
    description: 'Browse verified villas, houses, apartments, and plots with clearer pricing and agent details.',
    target: 'properties'
  },
  {
    icon: KeyRound,
    title: 'Rent a Property',
    description: 'Find family homes, furnished apartments, offices, and portions with clean monthly rent filters.',
    target: 'search'
  },
  {
    icon: Building2,
    title: 'Sell Your Property',
    description: 'List with stronger presentation, verified owner details, and higher-intent buyer inquiries.',
    target: 'contact'
  },
  {
    icon: Map,
    title: 'Explore Investment Projects',
    description: 'Compare upcoming communities, commercial projects, and city growth opportunities.',
    target: 'categories'
  }
]

export default function OfferSection() {
  return (
    <section id="services" className="section-spacing bg-white">
      <div className="content-shell">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-[760px] text-center"
        >
          <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-muted-gray">Services</p>
          <h2 className="mt-4 text-[38px] font-extrabold leading-[1] tracking-[-0.045em] text-text-dark md:text-[56px]">
            Everything you need to move with confidence.
          </h2>
        </motion.div>

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {services.map(({ icon: Icon, title, description, target }) => (
            <motion.article
              key={title}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="group flex min-h-[300px] flex-col rounded-[24px] border border-light-border bg-off-white p-6 transition-colors duration-300 hover:bg-white hover:shadow-[0_28px_70px_rgba(0,0,0,0.09)] md:p-7"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-white">
                <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="mt-8 text-[24px] font-extrabold leading-tight tracking-[-0.03em] text-soft-black">
                {title}
              </h3>
              <p className="mt-4 text-[14px] leading-[1.75] text-muted-gray">
                {description}
              </p>
              <a
                href={`#${target}`}
                className="mt-auto inline-flex items-center gap-2 pt-8 text-[13px] font-extrabold uppercase tracking-[0.12em] text-soft-black"
              >
                Learn more
                <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
