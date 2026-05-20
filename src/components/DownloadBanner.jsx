import { motion } from 'framer-motion'
import { Download, Smartphone } from 'lucide-react'
import { fadeUp, viewportOnce } from '../utils/motion'

const appImage =
  'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=82&w=1600&auto=format&fit=crop'

export default function DownloadBanner() {
  return (
    <section id="apps" className="section-spacing-bottom bg-off-white">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="content-shell relative min-h-[380px] overflow-hidden rounded-[28px] bg-black p-6 shadow-[0_32px_90px_rgba(0,0,0,0.18)] md:p-10 lg:p-12"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: `url('${appImage}')` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.88)_0%,rgba(5,5,5,0.66)_52%,rgba(5,5,5,0.38)_100%)]" />

        <div className="relative z-10 flex min-h-[300px] max-w-[620px] flex-col justify-center text-white">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-white/58">EstateNova App</p>
          <h2 className="mt-4 text-[40px] font-extrabold leading-[0.98] tracking-[-0.05em] md:text-[58px]">
            Search properties anywhere.
          </h2>
          <p className="mt-5 text-[17px] leading-[1.75] text-white/72">
            Save listings, compare options, and contact agents directly from your phone.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-full bg-white px-6 text-[14px] font-extrabold text-black transition-all duration-200 hover:-translate-y-0.5 sm:w-auto"
            >
              <Smartphone size={18} aria-hidden="true" />
              App Store
            </button>
            <button
              type="button"
              className="inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-full border border-white/20 bg-white/10 px-6 text-[14px] font-extrabold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 sm:w-auto"
            >
              <Download size={18} aria-hidden="true" />
              Google Play
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
