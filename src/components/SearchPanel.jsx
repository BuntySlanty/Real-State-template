import { useState } from 'react'
import { motion } from 'framer-motion'

export default function SearchPanel() {
  const [location, setLocation] = useState('📍 Lahore / DHA')
  const [type, setType] = useState('🏠 Residential')
  const [price, setPrice] = useState('PKR 50L - 2Cr')
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = () => {
    setIsSearching(true)
    setTimeout(() => {
      alert(`Searching for properties in ${location} with type ${type} in range ${price}...`)
      setIsSearching(false)
    }, 800)
  }

  return (
    <section id="search" className="bg-[#F5F5F5] py-[60px] px-6 md:px-[80px] m-0 w-full overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        
        {/* TOP: Elevated Search container (rounded-[24px], shadow) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full border border-[#E5E5E5] rounded-[24px] p-8 md:py-8 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16 shadow-[0_4px_24px_rgba(0,0,0,0.06)] bg-white -mt-24 relative z-40"
        >
          {/* Filter 1 — Location */}
          <div className="flex-1 flex flex-col justify-center min-h-[48px] md:border-r border-[#E5E5E5] md:pr-6 cursor-pointer group">
            <span className="text-[11px] text-[#999999] uppercase font-semibold select-none mb-1">Location</span>
            <select 
              value={location} 
              onChange={(e) => setLocation(e.target.value)}
              className="text-[14px] text-[#1A1A1A] font-medium bg-transparent border-b border-[#E5E5E5] focus:border-[#E8532A] outline-none mt-1 pb-2 cursor-pointer focus:text-[#E8532A] transition-colors"
            >
              <option value="📍 Lahore / DHA">📍 Lahore / DHA</option>
              <option value="📍 Lahore / Gulberg">📍 Lahore / Gulberg</option>
              <option value="📍 Lahore / Bahria Town">📍 Lahore / Bahria Town</option>
              <option value="📍 Lahore / Model Town">📍 Lahore / Model Town</option>
              <option value="📍 Lahore / Johar Town">📍 Lahore / Johar Town</option>
            </select>
          </div>

          {/* Filter 2 — Type */}
          <div className="flex-1 flex flex-col justify-center min-h-[48px] md:border-r border-[#E5E5E5] md:px-6 cursor-pointer group">
            <span className="text-[11px] text-[#999999] uppercase font-semibold select-none mb-1">Type</span>
            <select 
              value={type} 
              onChange={(e) => setType(e.target.value)}
              className="text-[14px] text-[#1A1A1A] font-medium bg-transparent border-b border-[#E5E5E5] focus:border-[#E8532A] outline-none mt-1 pb-2 cursor-pointer focus:text-[#E8532A] transition-colors"
            >
              <option value="🏠 Residential">🏠 Residential</option>
              <option value="🏢 Apartment">🏢 Apartment</option>
              <option value="🏡 Villa / House">🏡 Villa / House</option>
              <option value="💼 Commercial">💼 Commercial</option>
              <option value="🌱 Plot / Land">🌱 Plot / Land</option>
            </select>
          </div>

          {/* Filter 3 — Price */}
          <div className="flex-1 flex flex-col justify-center min-h-[48px] md:px-6 cursor-pointer group">
            <span className="text-[11px] text-[#999999] uppercase font-semibold select-none mb-1">Price</span>
            <select 
              value={price} 
              onChange={(e) => setPrice(e.target.value)}
              className="text-[14px] text-[#1A1A1A] font-medium bg-transparent border-b border-[#E5E5E5] focus:border-[#E8532A] outline-none mt-1 pb-2 cursor-pointer focus:text-[#E8532A] transition-colors"
            >
              <option value="PKR 50L - 2Cr">PKR 50L - 2Cr</option>
              <option value="PKR 20L - 50L">PKR 20L - 50L</option>
              <option value="PKR 2Cr - 5Cr">PKR 2Cr - 5Cr</option>
              <option value="PKR 5Cr+">PKR 5Cr+</option>
            </select>
          </div>

          {/* Search Action Pill Button */}
          <button 
            onClick={handleSearch}
            disabled={isSearching}
            className="bg-[#1A1A1A] hover:bg-[#E8532A] text-white text-[13px] font-bold py-[12px] px-[28px] rounded-full min-h-[48px] flex items-center justify-center transition-colors cursor-pointer select-none shadow-md"
          >
            {isSearching ? 'LEARNING...' : 'LEARN MORE 🔍'}
          </button>
        </motion.div>

        {/* BELOW SEARCH BAR — Two column layout */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 pt-8">
          {/* Left Column (50%) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 max-w-[500px]"
          >
            <span className="text-[12px] uppercase text-[#E8532A] font-bold tracking-wider mb-2 block">Find Your Dream Home</span>
            <h2 className="text-[32px] text-[#1A1A1A] font-bold leading-tight mb-4 select-none">
              Connecting People With <br />
              <span className="font-bold">Perfect </span>
              <span className="italic font-medium">Properties.</span>
            </h2>
            <p className="text-[14px] text-[#666666] leading-[1.7] max-w-[440px]">
              DreamHomes is Lahore's trusted property platform helping buyers, sellers, and renters find the right match. We provide verified listings, price insights, and direct agent contact for faster and smarter property decisions.
            </p>
          </motion.div>

          {/* Right Column (50%): Rounded Image Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 w-full"
          >
            <div className="w-full h-[320px] md:h-[380px] overflow-hidden rounded-[24px] shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800" 
                alt="Perfect Property" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
