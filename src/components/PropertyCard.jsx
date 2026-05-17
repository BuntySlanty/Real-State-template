import { motion } from 'framer-motion'

export default function PropertyCard({ property, index }) {
  const handleBookTour = (e) => {
    e.stopPropagation()
    const message = `Hello, I am interested in booking a tour for ${property.title} in ${property.location}`
    const whatsappUrl = `https://wa.me/923059961118?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="bg-white rounded-[16px] overflow-hidden border border-[#E5E5E5] shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-shadow duration-300 flex flex-col justify-between"
    >
      {/* Top Image */}
      <div className="w-full h-[185px] bg-[#F0F0F0] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col justify-between flex-1">
        <div className="mb-4">
          <h3 className="text-[14px] font-bold text-[#1A1A1A] mb-1.5 line-clamp-1">
            {property.title}
          </h3>
          <p className="text-[14px] font-bold text-[#E8532A] mb-2">
            {property.price}
          </p>
          <p className="text-[12px] text-[#666666] flex items-center gap-1">
            📍 {property.location}
          </p>
        </div>

        {/* Pill action button matching Figma template */}
        <button
          onClick={handleBookTour}
          className="w-full bg-white border border-[#1A1A1A] text-[#1A1A1A] text-[12px] font-bold py-[10px] rounded-full hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer select-none"
        >
          Book Tour
        </button>
      </div>
    </motion.div>
  )
}
