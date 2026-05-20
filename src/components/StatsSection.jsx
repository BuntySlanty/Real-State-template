import { motion } from 'framer-motion'
import { BadgeCheck, MapPin, ShieldCheck, Users } from 'lucide-react'
import { stats } from '../data/siteData'
import { fadeUp, staggerChildren, viewportOnce } from '../utils/motion'

const icons = [BadgeCheck, MapPin, Users, ShieldCheck]

export default function StatsSection() {
  return (
    <section className="section-spacing-tight bg-off-white">
      <motion.div
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="content-shell grid grid-cols-2 gap-4 rounded-[26px] bg-black p-5 text-white shadow-[0_30px_80px_rgba(0,0,0,0.16)] md:grid-cols-4 md:gap-5 md:p-8 lg:p-10"
      >
        {stats.map((stat, index) => {
          const Icon = icons[index]
          return (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="min-h-[158px] rounded-[20px] border border-white/10 bg-white/5 p-5 md:min-h-[176px] md:p-6"
            >
              <Icon size={20} className="text-warm-accent" aria-hidden="true" />
              <p className="mt-6 text-[36px] font-extrabold leading-none tracking-[-0.05em] md:text-[46px]">
                {stat.value}
              </p>
              <p className="mt-3 text-[13px] font-bold uppercase tracking-[0.12em] text-white/58">
                {stat.label}
              </p>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
