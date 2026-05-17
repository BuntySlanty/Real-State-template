import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Star } from 'lucide-react'

const initialFormData = {
  firstName: '',
  lastName: '',
  email: '',
  message: ''
}

const openWhatsApp = (message) => {
  const whatsappUrl = `https://wa.me/923059961118?text=${encodeURIComponent(message)}`
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
}

export default function ContactSection() {
  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const waMsg = `Hello DreamHomes, my name is ${formData.firstName} ${formData.lastName}.
Email: ${formData.email}
Message: ${formData.message}`

    setErrors({})
    openWhatsApp(waMsg)
    setSuccess(true)
    setFormData(initialFormData)
    setTimeout(() => setSuccess(false), 2500)
  }

  return (
    <section id="owners" className="bg-[#F4F6F8] px-4 md:px-10 lg:px-[80px] py-20 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-[1240px] rounded-[38px] bg-[#070707] p-4 md:p-8 lg:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.20)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-6 lg:gap-10 items-stretch">
          <div className="text-white p-6 md:p-10 lg:p-12 flex flex-col justify-between min-h-[430px]">
            <div>
              <span className="inline-flex border border-white/55 text-white text-[13px] font-semibold rounded-full px-[26px] py-[10px] mb-8 select-none">
                Contact
              </span>
              <h2 className="text-[34px] md:text-[45px] font-bold leading-[1.12] text-white mb-7 select-none">
                We are always ready to help you and answer your questions
              </h2>
              <p className="text-[14px] text-white/62 leading-[1.75] max-w-[430px] select-none">
                Stay informed with curated market updates, new showcase listings, local moves, and demo-ready property highlights. We respect your privacy and never share your information.
              </p>
            </div>

            <div className="flex items-center gap-4 mt-12">
              <div className="flex -space-x-4">
                {[
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop'
                ].map((src, index) => (
                  <img
                    key={src}
                    src={src}
                    alt={`Client ${index + 1}`}
                    className="w-[46px] h-[46px] rounded-full border-2 border-[#070707] object-cover"
                  />
                ))}
              </div>
              <div className="flex items-center gap-2 text-[14px] text-white/70 select-none">
                <Star size={15} fill="#F5B800" className="text-[#F5B800]" aria-hidden="true" />
                <span>4.5/10K (Reviews)</span>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative rounded-[34px] bg-[#F5F7FA] p-6 md:p-8 lg:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
          >
            {success && (
              <div
                role="status"
                aria-live="polite"
                className="absolute inset-0 bg-white/95 rounded-[34px] flex flex-col items-center justify-center text-center p-6 z-20"
              >
                <CheckCircle size={46} className="text-[#111111] mb-4" aria-hidden="true" />
                <h3 className="text-[20px] font-bold text-[#111111] mb-2">Thank you!</h3>
                <p className="text-[13px] text-[#666666]">We will contact you shortly.</p>
              </div>
            )}

            <h3 className="text-[30px] md:text-[34px] font-bold text-[#111111] mb-7 select-none">
              Get in Touch
            </h3>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 text-[13px]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col">
                  <label htmlFor="first-name" className="text-[13px] text-[#111111] font-bold mb-2 select-none">First Name</label>
                  <input
                    id="first-name"
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    aria-invalid={Boolean(errors.firstName)}
                    aria-describedby={errors.firstName ? 'first-name-error' : undefined}
                    className={`border ${errors.firstName ? 'border-red-500' : 'border-[#D7DDE5]'} focus:border-[#111111] outline-none py-3 px-4 rounded-[18px] text-[#111111] placeholder-[#A9B0BA] bg-transparent transition-all`}
                  />
                  {errors.firstName && <span id="first-name-error" className="text-red-500 text-[10px] mt-1">{errors.firstName}</span>}
                </div>

                <div className="flex flex-col">
                  <label htmlFor="last-name" className="text-[13px] text-[#111111] font-bold mb-2 select-none">Last Name</label>
                  <input
                    id="last-name"
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    aria-invalid={Boolean(errors.lastName)}
                    aria-describedby={errors.lastName ? 'last-name-error' : undefined}
                    className={`border ${errors.lastName ? 'border-red-500' : 'border-[#D7DDE5]'} focus:border-[#111111] outline-none py-3 px-4 rounded-[18px] text-[#111111] placeholder-[#A9B0BA] bg-transparent transition-all`}
                  />
                  {errors.lastName && <span id="last-name-error" className="text-red-500 text-[10px] mt-1">{errors.lastName}</span>}
                </div>
              </div>

              <div className="flex flex-col">
                <label htmlFor="email" className="text-[13px] text-[#111111] font-bold mb-2 select-none">Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={`border ${errors.email ? 'border-red-500' : 'border-[#D7DDE5]'} focus:border-[#111111] outline-none py-3 px-4 rounded-[18px] text-[#111111] placeholder-[#A9B0BA] bg-transparent transition-all`}
                />
                {errors.email && <span id="email-error" className="text-red-500 text-[10px] mt-1">{errors.email}</span>}
              </div>

              <div className="flex flex-col">
                <label htmlFor="message" className="text-[13px] text-[#111111] font-bold mb-2 select-none">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Message"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`border ${errors.message ? 'border-red-500' : 'border-[#D7DDE5]'} focus:border-[#111111] outline-none py-3 px-4 rounded-[18px] text-[#111111] placeholder-[#A9B0BA] bg-transparent transition-all resize-none`}
                />
                {errors.message && <span id="message-error" className="text-red-500 text-[10px] mt-1">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className="self-start bg-[#050505] text-white font-bold text-[13px] py-[13px] px-[34px] rounded-full hover:bg-[#E8532A] transition-colors cursor-pointer select-none shadow-[0_16px_35px_rgba(0,0,0,0.18)]"
              >
                Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
