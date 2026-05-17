import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

export default function PropertyCard({ property, index }) {
  const handleBookTour = (e) => {
    e.stopPropagation()
    const message = `Hello, I am interested in booking a tour for ${property.title} in ${property.location}`
    const whatsappUrl = `https://wa.me/923059961118?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-[24px] bg-[#090909] shadow-[0_22px_65px_rgba(0,0,0,0.14)]"
    >
      <div className="h-[230px] overflow-hidden bg-[#E8ECF1]">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-700"
          loading="lazy"
        />
      </div>

      <div className="bg-[#080808] p-5 text-white">
        <h3 className="text-[17px] font-bold leading-tight line-clamp-1">
          {property.title}
        </h3>
        <p className="text-[14px] font-bold text-white/90 mt-2">
          {property.price}
        </p>
        <p className="text-[12px] text-white/65 flex items-center gap-1.5 mt-2">
          <MapPin size={13} aria-hidden="true" className="flex-shrink-0" />
          {property.location}
        </p>

        <button
          onClick={handleBookTour}
          aria-label={`Book a tour for ${property.title} in ${property.location}`}
          className="mt-5 w-full bg-white text-[#111111] text-[13px] font-bold py-[11px] rounded-full hover:bg-[#E8532A] hover:text-white transition-colors cursor-pointer select-none"
        >
          Book Tour
        </button>
      </div>
    </motion.article>
  )
}
