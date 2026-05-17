import { motion } from 'framer-motion'

const cities = [
  {
    name: 'Delhi / NCR',
    properties: '173,000+ Properties',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=420&auto=format&fit=crop'
  },
  {
    name: 'Bangalore',
    properties: '55,000+ Properties',
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=420&auto=format&fit=crop'
  },
  {
    name: 'Pune',
    properties: '38,000+ Properties',
    image: 'https://images.unsplash.com/photo-1598434192043-71111c1b3f41?w=420&auto=format&fit=crop'
  },
  {
    name: 'Mumbai',
    properties: '43,000+ Properties',
    image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=420&auto=format&fit=crop'
  },
  {
    name: 'Hyderabad',
    properties: '33,000+ Properties',
    image: 'https://images.unsplash.com/photo-1588416499018-d8c6218d4d9d?w=420&auto=format&fit=crop'
  },
  {
    name: 'Kolkata',
    properties: '35,000+ Properties',
    image: 'https://images.unsplash.com/photo-1558431382-27e303142255?w=420&auto=format&fit=crop'
  }
]

export default function CitySection() {
  return (
    <section className="bg-[#F4F6F8] px-4 md:px-10 lg:px-[80px] py-20 overflow-hidden">
      <div className="mx-auto max-w-[1240px]">
        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[30px] md:text-[42px] text-[#111111] font-bold text-center mb-14 select-none"
        >
          Find Your Dream Property in Top Cities
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-8">
          {cities.map((city, index) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="group grid grid-cols-[128px_1fr] items-center gap-4 md:gap-5"
            >
              <div className="h-[112px] rounded-[22px] overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.10)]">
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-700"
                />
              </div>
              <div>
                <h3 className="text-[24px] md:text-[28px] font-bold text-[#111111] leading-tight">{city.name}</h3>
                <p className="text-[14px] text-[#555555] mt-3">{city.properties}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
