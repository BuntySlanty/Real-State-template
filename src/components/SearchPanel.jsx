import { useState } from 'react'
import { motion } from 'framer-motion'
import { Building2, MapPin, Search, Wallet } from 'lucide-react'

const locations = [
  'Delhi / NCR',
  'Karachi / DHA',
  'Islamabad / Blue Area',
  'Bangalore / Whitefield',
  'Dubai / Marina'
]

const propertyTypes = [
  'Commercial',
  'Residential',
  'Apartment',
  'Villa / House',
  'Plot / Land'
]

const priceRanges = [
  'PKR 50L - 2Cr',
  'PKR 20L - 50L',
  'PKR 2Cr - 5Cr',
  'PKR 5Cr+'
]

export default function SearchPanel() {
  const [location, setLocation] = useState(locations[0])
  const [type, setType] = useState(propertyTypes[0])
  const [price, setPrice] = useState(priceRanges[0])
  const [isSearching, setIsSearching] = useState(false)
  const [searchStatus, setSearchStatus] = useState('')

  const handleSearch = () => {
    setIsSearching(true)
    setSearchStatus('Scanning featured demo listings...')
    setTimeout(() => {
      setSearchStatus(`Curated ${type.toLowerCase()} options for ${location} in the ${price} range are highlighted below.`)
      setIsSearching(false)
    }, 700)
  }

  return (
    <section id="search" className="bg-[#F4F6F8] px-4 md:px-10 lg:px-[80px] pt-12 pb-20 overflow-hidden">
      <div className="mx-auto max-w-[1240px]">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[34px] bg-white p-5 md:p-8 shadow-[0_28px_80px_rgba(20,30,45,0.08)]"
        >
          <h2 className="text-[24px] md:text-[30px] font-bold text-[#111111] mb-6">
            Find Your Dream Home
          </h2>

          <div className="rounded-[30px] bg-[#EEF2F6] p-4 md:p-5 grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-4 md:gap-6 items-end shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
            <div className="flex flex-col gap-2">
              <label htmlFor="search-location" className="text-[13px] text-[#111111] font-bold">
                Location
              </label>
              <div className="flex items-center gap-2 border-b border-[#AEB7C2] pb-2">
                <MapPin size={16} aria-hidden="true" className="text-[#111111]" />
                <select
                  id="search-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-transparent text-[13px] font-medium text-[#2B2B2B] outline-none cursor-pointer"
                >
                  {locations.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="search-type" className="text-[13px] text-[#111111] font-bold">
                Type
              </label>
              <div className="flex items-center gap-2 border-b border-[#AEB7C2] pb-2">
                <Building2 size={16} aria-hidden="true" className="text-[#111111]" />
                <select
                  id="search-type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-transparent text-[13px] font-medium text-[#2B2B2B] outline-none cursor-pointer"
                >
                  {propertyTypes.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="search-price" className="text-[13px] text-[#111111] font-bold">
                Price
              </label>
              <div className="flex items-center gap-2 border-b border-[#AEB7C2] pb-2">
                <Wallet size={16} aria-hidden="true" className="text-[#111111]" />
                <select
                  id="search-price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-transparent text-[13px] font-medium text-[#2B2B2B] outline-none cursor-pointer"
                >
                  {priceRanges.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSearch}
              disabled={isSearching}
              className="h-[46px] rounded-full bg-[#050505] px-7 text-white text-[13px] font-bold flex items-center justify-center gap-2 shadow-[0_14px_30px_rgba(0,0,0,0.24)] hover:bg-[#E8532A] disabled:hover:bg-[#050505] disabled:cursor-wait transition-colors cursor-pointer"
            >
              {isSearching ? 'LOADING...' : 'LEARN MORE'}
              <Search size={16} aria-hidden="true" />
            </button>
          </div>

          {searchStatus && (
            <p role="status" aria-live="polite" className="mt-4 text-center text-[13px] font-medium text-[#666666]">
              {searchStatus}
            </p>
          )}

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h3 className="text-[34px] md:text-[44px] text-[#111111] font-bold leading-[1.1] tracking-tight select-none">
                Connecting People With <br />
                <span className="font-serif italic font-normal">Perfect</span> Properties.
              </h3>
              <p className="mt-7 text-[14px] md:text-[15px] text-[#555555] leading-[1.75] max-w-[740px]">
                DreamHomes is a premium real estate demo built to feel polished and cinematic. It showcases verified listings, clean search filters, elegant cards, and responsive sections for a presentation-ready property experience.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="h-[190px] md:h-[230px] rounded-[38px] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.13)]"
            >
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1100&auto=format&fit=crop"
                alt="Modern property exterior"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
