import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const tabs = [
  'Residential Apartment',
  'Independent House/Villa',
  'Plot/Land',
  'Office/Commercial',
  'Shop'
]

// Animated Counter component
function StatCounter({ targetValue, duration = 1.5 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const parseVal = (val) => {
    const numeric = parseInt(val.replace(/[^0-9]/g, ''), 10)
    const suffix = val.replace(/[0-9,]/g, '')
    return { numeric, suffix }
  }

  const { numeric, suffix } = parseVal(targetValue)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const end = numeric
    const totalSteps = 60
    const stepTime = (duration * 1000) / totalSteps
    const increment = Math.ceil(end / totalSteps)

    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [isInView, numeric, duration])

  const formatNum = (num) => {
    return num.toLocaleString()
  }

  return (
    <span ref={ref} className="text-[20px] font-bold text-[#1A1A1A] block">
      {formatNum(count)}{suffix}
    </span>
  )
}

export default function OfferSection() {
  const [activeTab, setActiveTab] = useState('Residential Apartment')

  const tabData = {
    'Residential Apartment': {
      title: 'READY TO MOVE IN APARTMENT',
      location: 'Lahore, Punjab | Super Built-up Area 1850 sq.ft',
      price: 'PKR 1,25,00,000',
      type: '2 BHK Apartment',
      images: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=300',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=300'
      ]
    },
    'Independent House/Villa': {
      title: 'LUXURY INDEPENDENT VILLA',
      location: 'Gulberg III, Lahore | 1 Kanal Area',
      price: 'PKR 8,50,00,000',
      type: '5 BHK Villa',
      images: [
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=300',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=300'
      ]
    },
    'Plot/Land': {
      title: 'PREMIUM RESIDENTIAL PLOT',
      location: 'DHA Phase 6, Lahore | 10 Marla Plot',
      price: 'PKR 1,85,00,000',
      type: 'Residential Land',
      images: [
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600',
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=300',
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=300'
      ]
    },
    'Office/Commercial': {
      title: 'MODERN COMMERCIAL SPACE',
      location: 'MM Alam Road, Lahore | 2500 sq.ft Office',
      price: 'PKR 4,50,00,000',
      type: 'Office Space',
      images: [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600',
        'https://images.unsplash.com/photo-1497366216548-37526070297c?w=300',
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300'
      ]
    },
    'Shop': {
      title: 'RETAIL OUTLET IN PREMIUM MALL',
      location: 'Packages Mall, Lahore | 800 sq.ft Shop',
      price: 'PKR 2,10,00,000',
      type: 'Commercial Shop',
      images: [
        'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=600',
        'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=300',
        'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=300'
      ]
    }
  }

  const currentData = tabData[activeTab] || tabData['Residential Apartment']

  return (
    <section id="tenants" className="bg-[#FFFFFF] py-[60px] px-6 md:px-[80px] w-full overflow-hidden border-t border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Heading */}
        <h2 className="text-[28px] text-[#1A1A1A] font-bold text-center mb-8 select-none">
          What we Offer
        </h2>

        {/* Scrollable Tabs */}
        <div className="w-full overflow-x-auto pb-4 mb-10 scrollbar-none flex justify-start md:justify-center border-b border-[#E5E5E5]">
          <div className="flex gap-8 whitespace-nowrap px-4">
            {tabs.map((tab) => {
              const isActive = activeTab === tab
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative text-[14px] font-medium pb-3 transition-colors cursor-pointer select-none ${
                    isActive ? 'text-[#E8532A]' : 'text-[#666666] hover:text-[#E8532A]'
                  }`}
                >
                  {tab}
                  {isActive && (
                    <motion.div
                      layoutId="tabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E8532A]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Content Row: 60/40 Layout */}
        <div className="flex flex-col lg:flex-row items-stretch gap-8 mb-16 overflow-hidden">
          {/* LEFT (60%): Horizontal card */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 lg:flex-[1.5] border border-[#E5E5E5] rounded-[12px] p-[16px] flex flex-col justify-between"
          >
            {/* Images strip */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              <div className="col-span-2 aspect-[16/9] overflow-hidden rounded-[8px]">
                <img
                  src={currentData.images[0]}
                  alt={currentData.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex-1 aspect-[16/9] overflow-hidden rounded-[8px]">
                  <img
                    src={currentData.images[1]}
                    alt={currentData.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 aspect-[16/9] overflow-hidden rounded-[8px]">
                  <img
                    src={currentData.images[2]}
                    alt={currentData.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Details */}
            <div>
              <h3 className="text-[14px] font-bold text-[#1A1A1A] uppercase tracking-wide mb-2 select-none">
                {currentData.title}
              </h3>
              <p className="text-[12px] text-[#666666] mb-4 select-none">
                {currentData.location}
              </p>
              <div className="flex items-center justify-between border-t border-[#E5E5E5] pt-4">
                <div>
                  <span className="text-[10px] text-[#999999] block uppercase font-medium">Price</span>
                  <span className="text-[14px] font-bold text-[#E8532A]">{currentData.price}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#999999] block uppercase font-medium">Type</span>
                  <span className="text-[12px] text-[#666666] font-medium">{currentData.type}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT (40%): Partially cut-off horizontal scroll teaser */}
          <div className="hidden lg:flex lg:flex-[1] border border-[#E5E5E5] rounded-[12px] p-[16px] flex-col justify-between translate-x-[40px] opacity-60 pointer-events-none select-none">
            <div className="aspect-[16/9] overflow-hidden rounded-[8px] mb-6">
              <img
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400"
                alt="Teaser"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-[14px] font-bold text-[#1A1A1A] uppercase tracking-wide mb-2">
                EXCEPTIONAL VILLAS & RANCHES
              </h3>
              <p className="text-[12px] text-[#666666]">
                Lahore Cantt | Premium Residential Area
              </p>
            </div>
          </div>
        </div>

        {/* STATS ROW (Figma Template Design: vertical stack, top black rounded icon square) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-[#E5E5E5]">
          {/* Stat 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-[60px] h-[60px] bg-[#1A1A1A] rounded-[16px] flex items-center justify-center text-white text-[24px] mb-4 shadow-md select-none">
              🏠
            </div>
            <StatCounter targetValue="50,000+" />
            <span className="text-[12px] text-[#666666] mt-1">Properties</span>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-[60px] h-[60px] bg-[#1A1A1A] rounded-[16px] flex items-center justify-center text-white text-[24px] mb-4 shadow-md select-none">
              🏙️
            </div>
            <StatCounter targetValue="50+" />
            <span className="text-[12px] text-[#666666] mt-1">Cities</span>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-[60px] h-[60px] bg-[#1A1A1A] rounded-[16px] flex items-center justify-center text-white text-[24px] mb-4 shadow-md select-none">
              😊
            </div>
            <StatCounter targetValue="98%" />
            <span className="text-[12px] text-[#666666] mt-1">Satisfaction</span>
          </div>

          {/* Stat 4 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-[60px] h-[60px] bg-[#1A1A1A] rounded-[16px] flex items-center justify-center text-white text-[24px] mb-4 shadow-md select-none">
              🎧
            </div>
            <span className="text-[20px] font-bold text-[#1A1A1A] block">24/7</span>
            <span className="text-[12px] text-[#666666] mt-1">Support</span>
          </div>
        </div>

      </div>
    </section>
  )
}
