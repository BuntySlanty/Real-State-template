import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { cities } from '../data/siteData'
import { fadeUp, staggerChildren, viewportOnce } from '../utils/motion'

export default function CitySection() {
  return (
    <section id="cities" className="section-spacing bg-white">
      <div className="content-shell">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-muted-gray">Top Cities</p>
            <h2 className="mt-4 max-w-[760px] text-[38px] font-extrabold leading-[1] tracking-[-0.045em] text-text-dark md:text-[56px]">
              Explore Pakistan's most active property markets.
            </h2>
          </div>
          <a
            href="#search"
            className="inline-flex min-h-[50px] w-full items-center justify-center rounded-full border border-light-border px-5 text-[13px] font-extrabold uppercase tracking-[0.12em] text-soft-black transition-all duration-200 hover:-translate-y-0.5 hover:border-black sm:w-auto"
          >
            Search cities
          </a>
        </motion.div>

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          {cities.map((city) => (
            <motion.a
              key={city.name}
              href="#search"
              variants={fadeUp}
              whileHover={{ x: 4 }}
              className="group grid grid-cols-[96px_minmax(0,1fr)_40px] items-center gap-3 rounded-[22px] border border-light-border bg-off-white p-3 transition-colors duration-300 hover:bg-white hover:shadow-[0_24px_60px_rgba(0,0,0,0.08)] sm:grid-cols-[112px_minmax(0,1fr)_44px] md:grid-cols-[132px_minmax(0,1fr)_44px] md:gap-4"
            >
              <div className="h-[92px] overflow-hidden rounded-[18px] bg-light-border sm:h-[104px] md:h-[118px]">
                <img
                  src={city.image}
                  alt={`${city.name} property market`}
                  width="640"
                  height="480"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-[24px] font-extrabold tracking-[-0.04em] text-soft-black md:text-[30px]">
                  {city.name}
                </h3>
                <p className="mt-2 text-[14px] font-bold text-muted-gray">{city.count}</p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                <ArrowRight size={17} aria-hidden="true" />
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
