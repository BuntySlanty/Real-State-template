import { motion } from 'framer-motion'
import { ArrowUpRight, Bath, Bed, Heart, MapPin, Maximize2 } from 'lucide-react'
import { fadeUp } from '../utils/motion'

export default function PropertyCard({ property }) {
  const handleViewDetails = () => {
    const message = `Hello EstateNova, I am interested in ${property.title} in ${property.location}.`
    const whatsappUrl = `https://wa.me/923000000000?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8 }}
      className="group flex h-full min-h-[390px] flex-col overflow-hidden rounded-[20px] border border-light-border bg-white shadow-[0_20px_50px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[0_28px_70px_rgba(0,0,0,0.1)]"
    >
      <div className="relative h-[160px] overflow-hidden bg-light-border sm:h-[180px] lg:h-[190px]">
        <img
          src={property.image}
          alt={property.title}
          width="900"
          height="620"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-black shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
          {property.badge}
        </div>
        <button
          type="button"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/62 text-white backdrop-blur-md transition-colors hover:bg-black"
          aria-label={`Save ${property.title}`}
        >
          <Heart size={17} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <p className="text-[19px] font-extrabold tracking-[-0.03em] text-soft-black md:text-[20px]">
          {property.price}
        </p>
        <h3 className="mt-2 text-[17px] font-extrabold leading-tight tracking-[-0.03em] text-text-dark md:text-[18px]">
          {property.title}
        </h3>
        <p className="mt-2 flex items-center gap-2 text-[13px] font-semibold text-muted-gray">
          <MapPin size={15} aria-hidden="true" />
          {property.location}
        </p>

        <div className="mt-3 grid grid-cols-3 gap-2 border-y border-light-border py-2.5">
          <span className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold text-muted-gray">
            <Bed size={15} aria-hidden="true" />
            {property.beds ? `${property.beds} Beds` : 'Studio'}
          </span>
          <span className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold text-muted-gray">
            <Bath size={15} aria-hidden="true" />
            {property.baths ? `${property.baths} Baths` : 'Ready'}
          </span>
          <span className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold text-muted-gray">
            <Maximize2 size={15} aria-hidden="true" />
            {property.area}
          </span>
        </div>

        <button
          type="button"
          onClick={handleViewDetails}
          className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-black px-5 text-[13px] font-extrabold text-white transition-all duration-200 hover:-translate-y-0.5"
        >
          View Details <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  )
}
