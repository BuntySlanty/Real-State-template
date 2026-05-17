import { motion } from 'framer-motion'

export default function DownloadBanner() {
  return (
    <section id="apps" className="bg-[#F4F6F8] px-4 md:px-10 lg:px-[80px] pt-8 pb-16 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-[1240px] h-[260px] md:h-[310px] relative rounded-[42px] overflow-hidden shadow-[0_26px_80px_rgba(0,0,0,0.18)]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center scale-[1.02]"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&auto=format&fit=crop')` }}
        />
        <div className="absolute inset-0 bg-black/58" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5 z-10">
          <h2 className="text-white text-[34px] md:text-[52px] font-bold mb-4 tracking-tight select-none">
            Download The App
          </h2>
          <p className="text-white/82 text-[16px] md:text-[22px] leading-[1.35] max-w-[680px] select-none">
            Download the DreamHomes app to explore verified properties, compare prices, and connect with trusted sellers anytime, anywhere.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
