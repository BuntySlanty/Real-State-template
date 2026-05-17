import { motion } from 'framer-motion'

const cities = [
  {
    name: 'Lahore',
    properties: '173,000+ Properties',
    image: 'https://images.unsplash.com/photo-1602088113235-229c19758e9f?w=400'
  },
  {
    name: 'Karachi',
    properties: '155,000+ Properties',
    image: 'https://images.unsplash.com/photo-1566847438217-76e82d383f84?w=400'
  },
  {
    name: 'Islamabad',
    properties: '138,000+ Properties',
    image: 'https://images.unsplash.com/photo-1627856013091-fed6e4e30025?w=400'
  },
  {
    name: 'Rawalpindi',
    properties: '43,000+ Properties',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400'
  },
  {
    name: 'Peshawar',
    properties: '33,000+ Properties',
    image: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=400'
  },
  {
    name: 'Multan',
    properties: '35,000+ Properties',
    image: 'https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?w=400'
  }
]

export default function CitySection() {
  return (
    <section className="bg-[#FFFFFF] py-[60px] px-6 md:px-[80px] w-full overflow-hidden border-t border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Heading */}
        <h2 className="text-[28px] text-[#1A1A1A] font-bold text-center mb-12 select-none">
          Find Your Dream Property in Top Pakistani Cities
        </h2>

        {/* City Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {cities.map((city, index) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center gap-4 bg-[#F5F5F5] rounded-[16px] p-4 border border-[#E5E5E5] hover:shadow-md hover:border-[#E8532A] transition-all cursor-pointer group"
            >
              {/* City Image */}
              <div className="w-[60px] h-[60px] rounded-[12px] overflow-hidden flex-shrink-0">
                <img 
                  src={city.image} 
                  alt={city.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* City Info */}
              <div className="flex flex-col">
                <span className="text-[14px] font-bold text-[#1A1A1A] group-hover:text-[#E8532A] transition-colors">{city.name}</span>
                <span className="text-[11px] text-[#666666] font-medium mt-0.5">{city.properties}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
