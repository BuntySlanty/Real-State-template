import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { categories } from '../data/siteData'
import { fadeUp, staggerChildren, viewportOnce } from '../utils/motion'

export default function CategorySection() {
  return (
    <section id="categories" className="section-spacing bg-off-white">
      <div className="content-shell">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div className="max-w-[760px]">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-muted-gray">Property Categories</p>
            <h2 className="mt-4 text-[38px] font-extrabold leading-[1] tracking-[-0.045em] text-text-dark md:text-[56px]">
              Search by the spaces people actually need.
            </h2>
          </div>
          <p className="max-w-[390px] text-[15px] leading-[1.8] text-muted-gray">
            From compact city apartments to commercial floors and residential plots, each category is curated for faster comparison.
          </p>
        </motion.div>

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5 xl:grid-cols-4"
        >
          {categories.map((category) => (
            <motion.a
              key={category.title}
              href="#properties"
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="group relative h-[260px] overflow-hidden rounded-[20px] bg-black shadow-[0_22px_55px_rgba(0,0,0,0.1)] sm:h-[300px] lg:h-[320px]"
            >
              <img
                src={category.image}
                alt={`${category.title} properties`}
                width="900"
                height="1200"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.18)_44%,rgba(0,0,0,0.82)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black">
                  <ArrowUpRight size={17} aria-hidden="true" />
                </div>
                <h3 className="text-[24px] font-extrabold leading-none tracking-[-0.04em] md:text-[26px]">{category.title}</h3>
                <p className="mt-2 text-[13px] font-bold text-white/72">{category.count}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
