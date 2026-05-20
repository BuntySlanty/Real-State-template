import { motion } from 'framer-motion'
import PropertyCard from './PropertyCard'
import { properties } from '../data/siteData'
import { fadeUp, staggerChildren, viewportOnce } from '../utils/motion'

export default function RecommendedProperties() {
  return (
    <section id="properties" className="section-spacing bg-off-white">
      <div className="content-shell">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-[720px] text-center"
        >
          <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-muted-gray">Curated Listings</p>
          <h2 className="mt-4 text-[40px] font-extrabold leading-[1] tracking-[-0.045em] text-text-dark md:text-[60px]">
            Recommended Properties
          </h2>
          <p className="mt-5 text-[16px] leading-[1.8] text-muted-gray">
            Premium listings selected for clearer pricing, stronger imagery, and practical location information.
          </p>
        </motion.div>

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5 xl:grid-cols-3"
        >
          {properties.map((property) => (
            <PropertyCard key={`${property.title}-${property.location}`} property={property} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
