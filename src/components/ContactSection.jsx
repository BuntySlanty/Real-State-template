import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  })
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

    setSuccess(true)
    setTimeout(() => {
      setSuccess(false)
      const waMsg = `Hello DreamHomes Lahore, my name is ${formData.firstName} ${formData.lastName}. 
Email: ${formData.email}
Message: ${formData.message}`
      const whatsappUrl = `https://wa.me/923059961118?text=${encodeURIComponent(waMsg)}`
      window.open(whatsappUrl, '_blank')
      setFormData({ firstName: '', lastName: '', email: '', message: '' })
    }, 1500)
  }

  return (
    <section id="owners" className="bg-[#F5F5F5] py-[100px] px-4 md:px-10 lg:px-[80px] w-full block relative z-30 border-t border-[#E5E5E5]">
      {/* Outer Card with rounded-[24px] matching Figma template */}
      <div className="max-w-[1200px] mx-auto bg-[#1A1A1A] rounded-[24px] flex flex-col lg:flex-row gap-0 items-stretch shadow-2xl relative">
        
        {/* Left Column (Standard layout block for 100% stability) */}
        <div className="flex-1 lg:flex-[0.9] flex flex-col justify-between text-white p-8 md:p-12 lg:p-16 bg-[#1A1A1A] rounded-t-[24px] lg:rounded-l-[24px] lg:rounded-tr-none">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col h-full justify-between"
          >
            <div>
              <span className="inline-block border border-[#666] text-white text-[12px] font-medium rounded-full px-[16px] py-[4px] mb-6 uppercase tracking-wider select-none">
                Contact
              </span>
              <h2 className="text-[26px] font-bold leading-[1.3] text-white mb-6 select-none">
                We are always ready to help you and answer your questions
              </h2>
              <p className="text-[13px] text-[#999999] leading-[1.7] mb-8 select-none">
                Stay informed with our bi-monthly email updates featuring market insights, new listings, and local property news. We respect your privacy.
              </p>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-3 mt-12 lg:mt-auto">
              <div className="flex -space-x-3">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop" 
                  alt="Client 1" 
                  className="w-[32px] h-[32px] rounded-full border-2 border-[#1A1A1A] object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop" 
                  alt="Client 2" 
                  className="w-[32px] h-[32px] rounded-full border-2 border-[#1A1A1A] object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop" 
                  alt="Client 3" 
                  className="w-[32px] h-[32px] rounded-full border-2 border-[#1A1A1A] object-cover"
                />
              </div>
              <div className="flex items-center gap-1.5 text-[12px] text-[#999999] select-none">
                <span className="text-[#F5B800]">★</span>
                <span>4.5/10K (Reviews)</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: White Form Card (Standard layout wrapper with interior motion) */}
        <div className="flex-1 lg:flex-[1.1] bg-[#1A1A1A] p-6 md:p-8 lg:p-12 flex flex-col justify-center rounded-b-[24px] lg:rounded-r-[24px] lg:rounded-bl-none">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-[20px] p-6 md:p-8 shadow-lg relative w-full h-auto z-10"
          >
            {success && (
              <div className="absolute inset-0 bg-white/95 rounded-[20px] flex flex-col items-center justify-center text-center p-6 z-20">
                <span className="text-4xl mb-4">✅</span>
                <h3 className="text-[18px] font-bold text-[#1A1A1A] mb-2">Thank you!</h3>
                <p className="text-[13px] text-[#666666]">We will contact you shortly.</p>
              </div>
            )}

            <h3 className="text-[20px] font-bold text-[#1A1A1A] mb-6 select-none">
              Get in Touch
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-[13px]">
              {/* First Name & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label className="text-[12px] text-[#1A1A1A] font-bold mb-1.5 select-none">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First name"
                    className={`border ${errors.firstName ? 'border-red-500' : 'border-[#E5E5E5]'} focus:border-[#E8532A] focus:ring-1 focus:ring-[#E8532A] outline-none py-2.5 px-4 rounded-[8px] text-[#1A1A1A] placeholder-[#CCCCCC] bg-[#F9F9F9] transition-all`}
                  />
                  {errors.firstName && <span className="text-red-500 text-[10px] mt-1">{errors.firstName}</span>}
                </div>

                <div className="flex flex-col">
                  <label className="text-[12px] text-[#1A1A1A] font-bold mb-1.5 select-none">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last name"
                    className={`border ${errors.lastName ? 'border-red-500' : 'border-[#E5E5E5]'} focus:border-[#E8532A] focus:ring-1 focus:ring-[#E8532A] outline-none py-2.5 px-4 rounded-[8px] text-[#1A1A1A] placeholder-[#CCCCCC] bg-[#F9F9F9] transition-all`}
                  />
                  {errors.lastName && <span className="text-red-500 text-[10px] mt-1">{errors.lastName}</span>}
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col">
                <label className="text-[12px] text-[#1A1A1A] font-bold mb-1.5 select-none">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@domain.com"
                  className={`border ${errors.email ? 'border-red-500' : 'border-[#E5E5E5]'} focus:border-[#E8532A] focus:ring-1 focus:ring-[#E8532A] outline-none py-2.5 px-4 rounded-[8px] text-[#1A1A1A] placeholder-[#CCCCCC] bg-[#F9F9F9] transition-all`}
                />
                {errors.email && <span className="text-red-500 text-[10px] mt-1">{errors.email}</span>}
              </div>

              {/* Message */}
              <div className="flex flex-col">
                <label className="text-[12px] text-[#1A1A1A] font-bold mb-1.5 select-none">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Write your inquiry here..."
                  className={`border ${errors.message ? 'border-red-500' : 'border-[#E5E5E5]'} focus:border-[#E8532A] focus:ring-1 focus:ring-[#E8532A] outline-none py-2.5 px-4 rounded-[8px] text-[#1A1A1A] placeholder-[#CCCCCC] bg-[#F9F9F9] transition-all resize-none`}
                />
                {errors.message && <span className="text-red-500 text-[10px] mt-1">{errors.message}</span>}
              </div>

              {/* Submit Action Button (Pill shaped, black style matching template) */}
              <div className="mt-2">
                <button
                  type="submit"
                  className="bg-[#1A1A1A] text-white font-bold text-[13px] py-[12px] px-[32px] rounded-full hover:bg-[#E8532A] transition-colors cursor-pointer select-none shadow-md"
                >
                  Send Inquiry
                </button>
              </div>
            </form>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
