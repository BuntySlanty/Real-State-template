const exploreLinks = [
  { label: 'Buy', targetId: 'properties' },
  { label: 'Rent', targetId: 'search' },
  { label: 'Projects', targetId: 'categories' },
  { label: 'Agents', targetId: 'contact' }
]

const companyLinks = [
  { label: 'About', targetId: 'services' },
  { label: 'Contact', targetId: 'contact' },
  { label: 'Careers' },
  { label: 'Privacy Policy' }
]

const socialIcons = [
  {
    label: 'Facebook',
    svg: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 8H6v4h3v12h5V12h3.6L18 8h-4V6.3c0-1 .2-1.3 1.1-1.3H18V0h-3.8C10.6 0 9 1.6 9 4.6V8z" />
      </svg>
    )
  },
  {
    label: 'Instagram',
    svg: (
      <svg className="h-4 w-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4z" />
        <path d="M17.5 6.5h.01" />
      </svg>
    )
  },
  {
    label: 'LinkedIn',
    svg: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-1 1.9-2.4 4-2.4 4.3 0 5.1 2.8 5.1 6.5V24h-4v-8.5c0-2 0-4.6-2.8-4.6s-3.2 2.2-3.2 4.5V24H8V8z" />
      </svg>
    )
  }
]

function FooterLink({ link, onNavigate }) {
  if (!link.targetId) {
    return (
      <span className="text-[14px] font-semibold text-white/38" aria-disabled="true">
        {link.label}
      </span>
    )
  }

  return (
    <a
      href={`#${link.targetId}`}
      onClick={(e) => onNavigate(e, link.targetId)}
      className="text-[14px] font-semibold text-white/58 transition-colors duration-200 hover:text-white"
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
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="section-spacing bg-black text-white">
      <div className="content-shell">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_0.75fr_1fr] lg:gap-12">
          <div>
            <h2 className="text-[28px] font-extrabold tracking-[-0.04em]">EstateNova</h2>
            <p className="mt-4 max-w-[370px] text-[14px] leading-[1.8] text-white/54">
              Verified Properties. Smarter Decisions. EstateNova helps buyers, tenants, owners, and agents move through Pakistan's property market with more clarity.
            </p>
            <div className="mt-6 flex gap-3">
              {socialIcons.map(({ label, svg }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white/72 transition-colors hover:bg-white hover:text-black"
                >
                  {svg}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[16px] font-extrabold text-white">Explore</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink link={link} onNavigate={scrollToSection} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[16px] font-extrabold text-white">Company</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink link={link} onNavigate={scrollToSection} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[16px] font-extrabold text-white">Contact</h3>
            <address className="mt-5 not-italic text-[14px] font-semibold leading-[2] text-white/58">
              Lahore, Pakistan
              <br />
              <a href="mailto:hello@estatenova.com" className="transition-colors hover:text-white">
                hello@estatenova.com
              </a>
              <br />
              <a href="tel:+923000000000" className="transition-colors hover:text-white">
                +92 300 0000000
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-7 text-[12px] font-semibold text-white/36 md:flex-row">
          <p>&copy; 2026 EstateNova. All rights reserved.</p>
          <p>Built for verified real-estate discovery in Pakistan.</p>
        </div>
      </div>
    </footer>
  )
}
