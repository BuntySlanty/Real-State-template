import { motion } from 'framer-motion'

export default function DownloadBanner() {
  return (
    <section className="bg-[#F5F5F5] py-[20px] px-4 md:px-10 lg:px-[80px] w-full overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-[1200px] mx-auto h-[220px] md:h-[200px] relative rounded-[24px] overflow-hidden shadow-xl"
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200')` }}
        >
          <div className="absolute inset-0 bg-black/65" />
        </div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 md:px-6 z-10 animate-slide-bottom">
          <h2 className="text-white text-[24px] md:text-[28px] font-bold mb-2 tracking-tight select-none">
            Download The App
          </h2>
          <p className="text-[#CCCCCC] text-[12px] md:text-[14px] max-w-[500px] mb-4 md:mb-6 line-clamp-2 select-none px-4">
            Download the DreamHomes app to explore verified properties, compare prices, and connect with trusted sellers anytime, anywhere.
          </p>

          <div className="flex gap-4">
            <button className="bg-transparent border border-white text-white text-[12px] font-medium px-[20px] py-[8px] rounded-full hover:bg-white hover:text-[#1A1A1A] transition-colors cursor-pointer select-none">
              App Store
            </button>
            <button className="bg-transparent border border-white text-white text-[12px] font-medium px-[20px] py-[8px] rounded-full hover:bg-white hover:text-[#1A1A1A] transition-colors cursor-pointer select-none">
              Play Store
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
