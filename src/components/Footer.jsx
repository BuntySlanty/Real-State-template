const col1Links = [
  'Mobile Apps', 'Our Services', 'Price Trends', 'Post Property', 
  'Real Estate Investments', 'Builders in Lahore', 'Area Converter', 
  'Articles', 'Rent Receipt', 'Customer Service', 'Sitemap'
]

const col2Links = [
  'About us', 'Contact us', 'Careers', 'Terms & Conditions', 
  'Request Info', 'Feedback', 'Report a Problem', 'Privacy Policy', 
  'Summmons', 'Grievances', 'Safety Guide'
]

const partners = [
  'Rozee.pk', 'Zameen.com', 'Olx Pakistan', 'Brecorder.com', 
  'Dawn.com', 'ARY Digital'
]

const socialIcons = [
  {
    label: 'Facebook',
    svg: (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
      </svg>
    )
  },
  {
    label: 'YouTube',
    svg: (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z"/>
      </svg>
    )
  },
  {
    label: 'Twitter',
    svg: (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
      </svg>
    )
  },
  {
    label: 'Instagram',
    svg: (
      <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    )
  }
]

export default function Footer() {
  const scrollToSection = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer id="dealers" className="bg-[#1A1A1A] text-white pt-[60px] pb-[30px] px-6 md:px-[80px]">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Column 1 — "DreamHomes" */}
          <div>
            <h4 className="text-white text-[14px] font-bold mb-4 uppercase tracking-wider select-none">
              DreamHomes
            </h4>
            <ul className="flex flex-col gap-2">
              {col1Links.map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-[#999999] text-[13px] hover:text-white transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 — "Company" */}
          <div>
            <h4 className="text-white text-[14px] font-bold mb-4 uppercase tracking-wider select-none">
              Company
            </h4>
            <ul className="flex flex-col gap-2">
              {col2Links.map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    onClick={link === 'Contact us' ? (e) => scrollToSection(e, 'owners') : undefined}
                    className="text-[#999999] text-[13px] hover:text-white transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — "Our Partners" */}
          <div>
            <h4 className="text-white text-[14px] font-bold mb-4 uppercase tracking-wider select-none">
              Our Partners
            </h4>
            <ul className="flex flex-col gap-2">
              {partners.map((partner) => (
                <li key={partner}>
                  <a 
                    href="#" 
                    className="text-[#999999] text-[13px] hover:text-white transition-colors duration-200"
                  >
                    {partner}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — "Contact Us" */}
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="text-white text-[14px] font-bold mb-3 select-none">
                Contact Us
              </h4>
              <p className="text-[#999999] text-[13px] mb-1 select-none font-bold">
                Toll Free: 1800-41-99099
              </p>
              <p className="text-[#999999] text-[12px] select-none">
                9:30 AM to 6:30 PM (Mon-Sun)
              </p>
            </div>

            <div>
              <h4 className="text-white text-[14px] font-bold mb-3 select-none">
                Connect with us
              </h4>
              <div className="flex gap-2">
                {socialIcons.map(({ svg, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="w-[28px] h-[28px] rounded-full bg-[#333] flex items-center justify-center text-white hover:bg-[#E8532A] transition-colors duration-200"
                  >
                    {svg}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#333] pt-[20px] text-center">
          <p className="text-[#666666] text-[12px] select-none">
            © 2025 DreamHomes Lahore. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
