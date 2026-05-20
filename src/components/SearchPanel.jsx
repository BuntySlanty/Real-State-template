import { useState } from 'react'
import { motion } from 'framer-motion'
import { Building2, ChevronDown, Home, KeyRound, MapPin, Search, Wallet } from 'lucide-react'
import { fadeUp, staggerChildren, viewportOnce } from '../utils/motion'

const cities = ['Lahore', 'Islamabad', 'Karachi', 'Rawalpindi', 'Multan', 'Faisalabad']
const propertyTypes = ['House', 'Apartment', 'Commercial', 'Plot', 'Upper Portion']
const budgets = ['PKR 50L - 1Cr', 'PKR 1Cr - 3Cr', 'PKR 3Cr - 7Cr', 'PKR 7Cr+', 'Flexible']
const purposes = ['Buy', 'Rent']

function SearchField({ id, label, icon: Icon, value, onChange, options }) {
  return (
    <label htmlFor={id} className="group block">
      <span className="mb-2 block text-[12px] font-extrabold uppercase tracking-[0.12em] text-muted-gray">
        {label}
      </span>
      <span className="flex min-h-[60px] items-center gap-3 rounded-[16px] border border-light-border bg-off-white px-4 transition-colors group-focus-within:border-black">
        <Icon size={18} className="text-soft-black" aria-hidden="true" />
        <select
          id={id}
          value={value}
          onChange={onChange}
          className="min-w-0 flex-1 appearance-none bg-transparent text-[15px] font-bold text-text-dark outline-none"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown size={16} className="text-muted-gray" aria-hidden="true" />
      </span>
    </label>
  )
}

export default function SearchPanel() {
  const [city, setCity] = useState(cities[0])
  const [type, setType] = useState(propertyTypes[0])
  const [budget, setBudget] = useState(budgets[1])
  const [purpose, setPurpose] = useState(purposes[0])
  const [status, setStatus] = useState('')

  const handleSearch = () => {
    setStatus(`Showing curated ${purpose.toLowerCase()} options for ${type.toLowerCase()} listings in ${city} within ${budget}.`)
  }

  return (
    <section id="search" className="relative z-30 bg-off-white py-14 md:py-20 lg:py-24">
      <div className="content-shell">
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-[26px] border border-light-border bg-white p-5 shadow-[0_32px_95px_rgba(0,0,0,0.16)] md:rounded-[30px] md:p-6 lg:p-8"
        >
          <motion.div variants={fadeUp} className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-muted-gray">Property Search</p>
              <h2 className="mt-2 text-[28px] font-extrabold leading-tight tracking-[-0.04em] text-soft-black md:text-[36px]">
                Find the right property faster.
              </h2>
            </div>
            <p className="max-w-[390px] text-[14px] leading-[1.7] text-muted-gray">
              Filter verified homes, rentals, plots, and commercial spaces across Pakistan's most active markets.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr_1fr_0.85fr_auto]">
            <SearchField id="search-city" label="City" icon={MapPin} value={city} onChange={(e) => setCity(e.target.value)} options={cities} />
            <SearchField id="search-type" label="Property Type" icon={Home} value={type} onChange={(e) => setType(e.target.value)} options={propertyTypes} />
            <SearchField id="search-budget" label="Budget" icon={Wallet} value={budget} onChange={(e) => setBudget(e.target.value)} options={budgets} />
            <SearchField id="search-purpose" label="Purpose" icon={KeyRound} value={purpose} onChange={(e) => setPurpose(e.target.value)} options={purposes} />
            <button
              type="button"
              onClick={handleSearch}
              className="mt-2 flex min-h-[60px] w-full items-center justify-center gap-2 rounded-[16px] bg-black px-7 text-[14px] font-extrabold text-white shadow-[0_18px_42px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 md:mt-0 lg:self-end"
            >
              Search <Search size={17} aria-hidden="true" />
            </button>
          </motion.div>

          {status && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              aria-live="polite"
              className="mt-5 rounded-[16px] bg-off-white px-4 py-3 text-[13px] font-semibold text-muted-gray"
            >
              <Building2 size={15} className="mr-2 inline text-soft-black" aria-hidden="true" />
              {status}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
