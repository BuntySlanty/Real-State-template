const dreamHomeLinks = [
  { label: 'Mobile Apps', targetId: 'apps' },
  { label: 'Our Services', targetId: 'tenants' },
  { label: 'Price Trends' },
  { label: 'Post your Property', targetId: 'owners' },
  { label: 'Real Estate Investments' },
  { label: 'Builder Network' },
  { label: 'Area Converter' },
  { label: 'Articles' },
  { label: 'Rent Receipt' },
  { label: 'Customer Service', targetId: 'owners' }
]

const companyLinks = [
  { label: 'About us', targetId: 'search' },
  { label: 'Contact us', targetId: 'owners' },
  { label: 'Careers with us' },
  { label: 'Terms & Conditions' },
  { label: 'Request Info', targetId: 'owners' },
  { label: 'Feedback', targetId: 'owners' },
  { label: 'Report a problem', targetId: 'owners' },
  { label: 'Privacy Policy' },
  { label: 'Summons / Notices' }
]

const partners = [
  'Naukri.com - Jobs',
  'Naukrigulf.com - Jobs',
  'Jeevansathi.com',
  'Matrimonials',
  'Shiksha.com - Education',
  'Policybazaar.com'
]

const socialIcons = [
  {
    label: 'Facebook',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
      </svg>
    )
  },
  {
    label: 'YouTube',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z" />
      </svg>
    )
  },
  {
    label: 'Twitter',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.953 4.57a10 10 0 0 1-2.825.775 4.958 4.958 0 0 0 2.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 0 0-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 0 0-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.06a4.923 4.923 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.212.085 4.936 4.936 0 0 0 4.604 3.417 9.867 9.867 0 0 1-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0 0 7.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0 0 24 4.59z" />
      </svg>
    )
  },
  {
    label: 'Instagram',
    svg: (
      <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    )
  }
]

function FooterLink({ link, onNavigate }) {
  if (!link.targetId) {
    return (
      <span aria-disabled="true" className="text-white/48 text-[14px] cursor-default">
        {link.label}
      </span>
    )
  }

  return (
    <a
      href={`#${link.targetId}`}
      onClick={(e) => onNavigate(e, link.targetId)}
      className="text-white/62 text-[14px] hover:text-white transition-colors duration-200"
    >
      {link.label}
    </a>
  )
}

export default function Footer() {
  const scrollToSection = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer id="dealers" className="bg-[#050505] text-white pt-[70px] pb-[34px] px-6 md:px-[80px]">
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16 mb-14">
          <div>
            <h4 className="text-white text-[20px] font-bold mb-5 select-none">
              DreamHomes
            </h4>
            <ul className="flex flex-col gap-3">
              {dreamHomeLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink link={link} onNavigate={scrollToSection} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-[20px] font-bold mb-5 select-none">
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink link={link} onNavigate={scrollToSection} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-[20px] font-bold mb-5 select-none">
              Our Partners
            </h4>
            <ul className="flex flex-col gap-3">
              {partners.map((partner) => (
                <li key={partner}>
                  <span aria-disabled="true" className="text-white/48 text-[14px] cursor-default">
                    {partner}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-12">
            <div>
              <h4 className="text-white text-[20px] font-bold mb-5 select-none">
                Contact Us
              </h4>
              <p className="text-white/60 text-[14px] mb-3 select-none font-semibold">
                WhatsApp: +92 305 9961118
              </p>
              <p className="text-white/48 text-[14px] select-none">
                9:30 AM to 6:30 PM (Mon-Sun)
              </p>
            </div>

            <div>
              <h4 className="text-white text-[22px] font-bold mb-5 select-none">
                Connect with us
              </h4>
              <div className="flex gap-5">
                {socialIcons.map(({ svg, label }) => (
                  <button
                    key={label}
                    type="button"
                    disabled
                    aria-label={`${label} is not available in this demo`}
                    title={`${label} is not available in this demo`}
                    className="w-[34px] h-[34px] rounded-full bg-white/10 flex items-center justify-center text-white/80 opacity-80 cursor-not-allowed"
                  >
                    {svg}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-[24px] text-center">
          <p className="text-white/38 text-[12px] select-none">
            &copy; 2025 DreamHomes. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
