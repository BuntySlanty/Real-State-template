import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, MessageCircle, Phone, Star } from 'lucide-react'
import { fadeLeft, fadeRight, viewportOnce } from '../utils/motion'

const initialFormData = {
  name: '',
  phone: '',
  email: '',
  city: '',
  message: ''
}

const openWhatsApp = (message) => {
  const whatsappUrl = `https://wa.me/923000000000?text=${encodeURIComponent(message)}`
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[12px] font-extrabold uppercase tracking-[0.12em] text-muted-gray">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[12px] font-semibold text-red-600">
          {error}
        </p>
      )}
    </div>
  )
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

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Enter a valid email'
    }
    if (!formData.city.trim()) newErrors.city = 'City is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const waMsg = `Hello EstateNova, I would like a callback.
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
City: ${formData.city}
Message: ${formData.message}`

    setErrors({})
    openWhatsApp(waMsg)
    setSuccess(true)
    setFormData(initialFormData)
    setTimeout(() => setSuccess(false), 2600)
  }

  const inputClass = (hasError) =>
    `min-h-[56px] w-full rounded-[16px] border bg-off-white px-4 text-[15px] font-semibold text-text-dark outline-none transition-colors placeholder:text-muted-gray/70 focus:border-black ${
      hasError ? 'border-red-500' : 'border-light-border'
    }`

  return (
    <section id="contact" className="section-spacing bg-off-white">
      <div className="content-shell overflow-hidden rounded-[28px] bg-black shadow-[0_34px_100px_rgba(0,0,0,0.18)]">
        <div className="grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr]">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex min-h-[520px] flex-col justify-between p-6 text-white md:p-10 lg:min-h-[560px] lg:p-12"
          >
            <div>
              <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-white/52">Contact</p>
              <h2 className="mt-5 max-w-[520px] text-[42px] font-extrabold leading-[0.98] tracking-[-0.05em] md:text-[62px]">
                Ready to find your next property?
              </h2>
              <p className="mt-6 max-w-[520px] text-[16px] leading-[1.85] text-white/68">
                Speak with EstateNova about verified homes, rentals, plots, and agent-led property opportunities across Pakistan.
              </p>
            </div>

            <div className="mt-10 space-y-5">
              <a href="tel:+923000000000" className="flex items-center gap-3 text-[17px] font-extrabold text-white">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black">
                  <Phone size={18} aria-hidden="true" />
                </span>
                +92 300 0000000
              </a>
              <button
                type="button"
                onClick={() => openWhatsApp('Hello EstateNova, I want to discuss a property requirement.')}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-[14px] font-extrabold text-black transition-all duration-200 hover:-translate-y-0.5 sm:w-auto"
              >
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp EstateNova
              </button>
              <div className="flex items-center gap-3 rounded-[20px] border border-white/10 bg-white/6 p-4">
                <div className="flex text-warm-accent">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <Star key={item} size={16} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-[13px] font-bold text-white/70">4.9 average client rating from property seekers and owners.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative bg-white p-5 md:p-8 lg:p-10"
          >
            {success && (
              <div
                role="status"
                aria-live="polite"
                className="absolute inset-4 z-20 flex flex-col items-center justify-center rounded-[24px] bg-white/96 p-6 text-center shadow-[0_18px_60px_rgba(0,0,0,0.12)] backdrop-blur-sm"
              >
                <CheckCircle size={46} className="mb-4 text-black" aria-hidden="true" />
                <h3 className="text-[24px] font-extrabold tracking-[-0.03em] text-soft-black">Request received</h3>
                <p className="mt-2 text-[14px] font-semibold text-muted-gray">EstateNova will contact you shortly.</p>
              </div>
            )}

            <div className="mb-8">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-muted-gray">Callback Request</p>
              <h3 className="mt-3 text-[34px] font-extrabold leading-tight tracking-[-0.04em] text-soft-black md:text-[42px]">
                Tell us what you need.
              </h3>
            </div>

            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field id="name" label="Name" error={errors.name}>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={inputClass(errors.name)}
                />
              </Field>

              <Field id="phone" label="Phone" error={errors.phone}>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+92 300 0000000"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  className={inputClass(errors.phone)}
                />
              </Field>

              <Field id="email" label="Email" error={errors.email}>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={inputClass(errors.email)}
                />
              </Field>

              <Field id="city" label="City" error={errors.city}>
                <input
                  id="city"
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Lahore"
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'city-error' : undefined}
                  className={inputClass(errors.city)}
                />
              </Field>

              <div className="md:col-span-2">
                <Field id="message" label="Message" error={errors.message}>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Share your budget, location, and preferred property type."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`${inputClass(errors.message)} min-h-[150px] resize-none py-4`}
                  />
                </Field>
              </div>

              <button
                type="submit"
                className="min-h-[56px] w-full rounded-full bg-black px-7 text-[14px] font-extrabold text-white transition-all duration-200 hover:-translate-y-0.5 md:col-span-2 md:w-max"
              >
                Request a Callback
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
