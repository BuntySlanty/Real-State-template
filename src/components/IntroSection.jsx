import { motion } from 'framer-motion'

export default function IntroSection() {
  return (
    <section className="px-6 md:px-10 lg:px-16 py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left - Text */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs text-muted-gray font-medium tracking-[0.2em] uppercase mb-4">
            About EstateNova
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-black leading-tight tracking-tight mb-6">
            Connecting People With{' '}
            <span className="font-serif-italic font-normal">Perfect</span>{' '}
            Properties.
          </h2>
          <p className="text-muted-gray text-base md:text-lg leading-relaxed max-w-lg">
            We bridge the gap between property seekers and verified listings. Whether you're buying
            your first home, selling a cherished property, or searching for the ideal rental — our
            platform makes it effortless to compare options, connect with trusted agents, and make
            confident decisions, faster than ever.
          </p>
          <div className="flex gap-8 mt-10">
            <div>
              <p className="text-3xl font-semibold text-primary-black">12K+</p>
              <p className="text-xs text-muted-gray mt-1 tracking-wide">Happy Clients</p>
            </div>
            <div className="w-px bg-light-border" />
            <div>
              <p className="text-3xl font-semibold text-primary-black">8+</p>
              <p className="text-xs text-muted-gray mt-1 tracking-wide">Years Experience</p>
            </div>
            <div className="w-px bg-light-border" />
            <div>
              <p className="text-3xl font-semibold text-primary-black">200+</p>
              <p className="text-xs text-muted-gray mt-1 tracking-wide">Expert Agents</p>
            </div>
          </div>
        </motion.div>

        {/* Right - Image */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop"
              alt="Modern home interior"
              className="w-full h-[400px] md:h-[480px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          {/* Floating Label */}
          <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg px-5 py-3">
            <p className="text-xs text-muted-gray">Verified Listings</p>
            <p className="text-lg font-semibold text-primary-black">50,000+</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
