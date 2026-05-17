import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Building2, Headphones, Home, Smile } from 'lucide-react'

const tabs = [
  'Residential Apartment',
  'Independent House/Villa',
  'Plot/Land',
  'Office/Commercial',
  'Shop'
]

const tabData = {
  'Residential Apartment': {
    title: 'READY TO MOVE IN APARTMENT',
    location: 'Sector 74 | Super Built-up Area 1850 sq.ft',
    price: 'PKR 1,25,00,000',
    type: '3 BHK Apartment',
    count: '6,300+ Properties',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=760&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=420&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=420&auto=format&fit=crop'
    ]
  },
  'Independent House/Villa': {
    title: 'LUXURY INDEPENDENT VILLA',
    location: 'Green Avenue | 1 Kanal Area',
    price: 'PKR 8,50,00,000',
    type: '5 BHK Villa',
    count: '4,800+ Properties',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=760&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=420&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=420&auto=format&fit=crop'
    ]
  },
  'Plot/Land': {
    title: 'PREMIUM RESIDENTIAL PLOT',
    location: 'New City Extension | 10 Marla Plot',
    price: 'PKR 1,85,00,000',
    type: 'Residential Land',
    count: '2,900+ Properties',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=760&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=420&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=420&auto=format&fit=crop'
    ]
  },
  'Office/Commercial': {
    title: 'MODERN COMMERCIAL SPACE',
    location: 'Business District | 2500 sq.ft Office',
    price: 'PKR 4,50,00,000',
    type: 'Office Space',
    count: '3,100+ Properties',
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=760&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=420&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=420&auto=format&fit=crop'
    ]
  },
  Shop: {
    title: 'RETAIL OUTLET IN PREMIUM MALL',
    location: 'Lifestyle Mall | 800 sq.ft Shop',
    price: 'PKR 2,10,00,000',
    type: 'Commercial Shop',
    count: '1,700+ Properties',
    images: [
      'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=760&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=420&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=420&auto=format&fit=crop'
    ]
  }
}

const stats = [
  { icon: Home, value: '50,000+', label: 'Properties' },
  { icon: Building2, value: '50+', label: 'Cities' },
  { icon: Smile, value: '98%', label: 'Satisfaction' },
  { icon: Headphones, value: '24/7', label: 'Support', staticValue: true }
]

function StatCounter({ targetValue, duration = 1.5 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const numeric = parseInt(targetValue.replace(/[^0-9]/g, ''), 10)
  const suffix = targetValue.replace(/[0-9,]/g, '')

  useEffect(() => {
    if (!isInView || Number.isNaN(numeric)) return
    let start = 0
    const totalSteps = 60
    const increment = Math.ceil(numeric / totalSteps)
    const timer = setInterval(() => {
      start += increment
      if (start >= numeric) {
        setCount(numeric)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, (duration * 1000) / totalSteps)

    return () => clearInterval(timer)
  }, [duration, isInView, numeric])

  return (
    <span ref={ref} className="text-[20px] font-bold text-[#111111] block">
      {Number.isNaN(numeric) ? targetValue : `${count.toLocaleString()}${suffix}`}
    </span>
  )
}

export default function OfferSection() {
  const [activeTab, setActiveTab] = useState('Residential Apartment')
  const currentData = tabData[activeTab]

  return (
    <section id="tenants" className="bg-white px-4 md:px-10 lg:px-[80px] py-20 overflow-hidden">
      <div className="mx-auto max-w-[1240px]">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[30px] md:text-[42px] text-[#111111] font-bold text-center mb-10 select-none"
        >
          What we Offer
        </motion.h2>

        <div className="w-full overflow-x-auto pb-5 mb-10">
          <div className="flex min-w-max items-center gap-7 md:gap-10 px-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative text-[15px] md:text-[17px] font-semibold pb-3 transition-colors cursor-pointer select-none ${
                    isActive ? 'text-[#111111]' : 'text-[#777777] hover:text-[#111111]'
                  }`}
                >
                  {tab}
                  {isActive && (
                    <motion.span
                      layoutId="offerUnderline"
                      className="absolute left-0 right-[-28px] bottom-0 h-[2px] bg-[#111111]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.9fr_0.72fr] gap-5 md:gap-7 items-stretch mb-16">
          <motion.div
            key={`${activeTab}-image`}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="rounded-[24px] overflow-hidden min-h-[270px] md:min-h-[360px] shadow-[0_22px_60px_rgba(0,0,0,0.10)]"
          >
            <img src={currentData.images[0]} alt={currentData.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </motion.div>

          <motion.div
            key={`${activeTab}-details`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-center gap-5"
          >
            <div className="text-center lg:text-left">
              <p className="text-[24px] md:text-[30px] font-bold text-[#111111] leading-none">{currentData.count}</p>
              <p className="text-[13px] text-[#777777] mt-1">Properties</p>
            </div>
            <div className="rounded-[24px] bg-[#F4F6F8] p-6">
              <h3 className="text-[15px] font-bold text-[#111111] uppercase tracking-wide">{currentData.title}</h3>
              <p className="text-[12px] text-[#666666] mt-2">{currentData.location}</p>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div>
                  <span className="text-[11px] text-[#999999] uppercase font-semibold">Price</span>
                  <p className="text-[14px] font-bold text-[#111111] mt-1">{currentData.price}</p>
                </div>
                <div>
                  <span className="text-[11px] text-[#999999] uppercase font-semibold">Type</span>
                  <p className="text-[14px] font-bold text-[#111111] mt-1">{currentData.type}</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {currentData.images.slice(1).map((image) => (
                <div key={image} className="h-[118px] rounded-[18px] overflow-hidden">
                  <img src={image} alt={currentData.title} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block rounded-[26px] overflow-hidden shadow-[0_22px_60px_rgba(0,0,0,0.10)]"
          >
            <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=760&auto=format&fit=crop" alt="Independent villa" className="w-full h-full object-cover" />
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {stats.map(({ icon: Icon, value, label, staticValue }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-[76px] h-[76px] md:w-[90px] md:h-[90px] bg-[#080808] rounded-[22px] flex items-center justify-center text-white mb-4 shadow-[0_18px_40px_rgba(0,0,0,0.18)]">
                <Icon size={36} strokeWidth={1.8} aria-hidden="true" />
              </div>
              {staticValue ? (
                <span className="text-[20px] font-bold text-[#111111] block">{value}</span>
              ) : (
                <StatCounter targetValue={value} />
              )}
              <span className="text-[13px] text-[#666666] mt-1">{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
