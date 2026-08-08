import { useState } from 'react'
import Reveal from './Reveal'
import { siteConfig } from '../config/siteConfig'

// TODO: Add FAQ section before enabling this footer link
const FAQ_HREF = null

const linkedInHref = siteConfig.linkedInUrl || '#'

const navGroups = [
  {
    heading: 'Contact',
    links: [
      { label: 'Email Shubham', href: `mailto:${siteConfig.email}` },
      { label: `Call ${siteConfig.phoneDisplay}`, href: `tel:${siteConfig.phoneInternational}` },
      { label: 'LinkedIn', href: linkedInHref },
      { label: 'Book a Financial Review', href: '#contact' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Virtual CFO & MIS', href: '#virtual-cfo' },
      { label: 'Digital Accounting Systems', href: '#digital-accounting' },
      { label: 'GST, Tax & Compliance', href: '#gst-taxation' },
      { label: 'Audit & Business Advisory', href: '#audit-assurance' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Finance Insights', href: '#finance-brief' },
      { label: 'Business Finance Truths', href: '#authority-truths-title' },
      { label: 'Financial Control Roadmap', href: '#how-it-works' },
      // FAQ_HREF is null until an FAQ section exists
      ...(FAQ_HREF ? [{ label: 'Frequently Asked Questions', href: FAQ_HREF }] : []),
    ],
  },
  {
    heading: 'Information',
    links: [
      { label: 'How We Work', href: '#services' },
      { label: 'Financial Review Process', href: '#how-it-works' },
      { label: 'Client Onboarding', href: '#contact' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    heading: 'About',
    links: [
      { label: 'About Shubham', href: '#about' },
      { label: 'JASJ & Associates', href: '#jasj' },
      { label: 'Industries We Serve', href: '#business-solutions' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    heading: 'Legal',
    // TODO: Complete legal pages before launch
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Use', href: '/terms-of-use' },
      { label: 'Professional Disclaimer', href: '/professional-disclaimer' },
      { label: 'Cookie Policy', href: '/cookie-policy' },
    ],
  },
]

function EmailIcon() {
  return (
    <svg className="h-[18px] w-[18px] shrink-0 text-[#8A8A8A]" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="1.5" y="3.5" width="15" height="11" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.5 5.5L9 10l6.5-4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const currentYear = new Date().getFullYear()

  const handleSubmit = (event) => {
    event.preventDefault()

    // TODO: Connect newsletter form before launch
    const trimmed = email.trim()
    if (!trimmed) {
      setStatus('error')
      return
    }

    setStatus('idle')
  }

  return (
    <footer className="bg-white px-5 py-16 md:px-8 md:py-20 xl:px-[56px] xl:py-[72px]">
      <Reveal direction="up" distance={18} duration={700}>
        <div className="mx-auto w-full max-w-[1360px] rounded-[28px] border border-[#D8E4EA] bg-[#F5F6F7] p-6 md:rounded-[32px] md:p-10 lg:p-14 xl:p-16">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.55fr] lg:gap-14 xl:gap-16">
            <Reveal direction="up" delay={60} distance={14} duration={650} className="max-w-[440px]">
              <h2
                id="finance-brief"
                className="text-[19px] font-semibold tracking-[-0.015em] text-[#151515] md:text-[20px]"
              >
                Get the Finance Brief
              </h2>

              <p className="mt-4 max-w-[400px] text-[15.5px] leading-[1.6] text-[#555B61]">
                Practical insights on{' '}
                <span className="font-semibold text-[#0B3A5B]">accounting</span>,{' '}
                <span className="font-semibold text-[#0B3A5B]">cash flow</span>, compliance and{' '}
                <span className="font-semibold text-[#0B3A5B]">business finance</span>
                —delivered to your inbox.
              </p>

              <form className="mt-8" onSubmit={handleSubmit} noValidate>
                <label htmlFor="finance-brief-email" className="sr-only">
                  Work email address
                </label>

                <div className="flex h-[60px] w-full max-w-[440px] items-center gap-3 rounded-full border border-[#D8E4EA] bg-white px-[18px] transition focus-within:border-[#0B3A5B] focus-within:ring-2 focus-within:ring-[#0B3A5B]/25">
                  <EmailIcon />
                  <input
                    id="finance-brief-email"
                    type="email"
                    name="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      if (status !== 'idle') setStatus('idle')
                    }}
                    placeholder="Enter your work email"
                    className="min-w-0 flex-1 border-0 bg-transparent text-[14.5px] text-[#151515] outline-none placeholder:text-[#8A8A8A]"
                    autoComplete="email"
                    required
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to the Finance Brief"
                    className="group inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B3A5B] text-white transition-colors duration-300 hover:bg-[#082A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A321] focus-visible:ring-offset-2"
                  >
                    <svg
                      className="h-4 w-4 transition-colors duration-300 group-hover:text-[#D9A321]"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.5 8h9M8.5 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform duration-300 group-hover:translate-x-[1px]"
                      />
                    </svg>
                  </button>
                </div>

                <p className="mt-2.5 text-[12.5px] leading-[1.45] text-[#8A8A8A]">
                  Useful insights. No noise. Unsubscribe anytime.
                </p>

                <div className="mt-2 min-h-[20px]" aria-live="polite">
                  {status === 'error' && (
                    <p className="text-[13px] font-medium text-[#8A3A3A]">
                      Please enter a valid email address.
                    </p>
                  )}
                </div>
              </form>
            </Reveal>

            <Reveal direction="up" delay={120} distance={14} duration={650} as="nav" aria-label="Footer navigation">
              <div className="grid grid-cols-1 gap-x-8 gap-y-9 min-[430px]:grid-cols-2 md:grid-cols-3 md:gap-y-10">
                {navGroups.map((group) => (
                  <div key={group.heading}>
                    <h3 className="mb-4 text-[15.5px] font-semibold text-[#151515] md:text-[16px]">
                      {group.heading}
                    </h3>
                    <ul className="space-y-2">
                      {group.links.map((link) => (
                        <li key={`${group.heading}-${link.label}`}>
                          <a
                            href={link.href}
                            className="inline-block text-[14.5px] leading-[1.7] text-[#555B61] transition-colors duration-300 hover:text-[#0B3A5B] hover:decoration-[#D9A321] hover:underline hover:underline-offset-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2 motion-reduce:transition-none"
                            {...(link.href.startsWith('http')
                              ? { target: '_blank', rel: 'noopener noreferrer' }
                              : {})}
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal
            direction="up"
            delay={180}
            distance={12}
            duration={650}
            className="mt-14 flex flex-col gap-5 md:mt-16 md:flex-row md:items-end md:justify-between md:gap-10"
          >
            <div>
              <p className="text-[clamp(34px,5vw,60px)] font-semibold leading-[0.96] tracking-[-0.03em] text-[#151515]">
                <span className="block">CA Shubham</span>
                <span className="block">Jindal</span>
              </p>
              <p className="mt-3 text-[14px] font-medium text-[#0B3A5B]">
                {siteConfig.professionalTitle}
              </p>
              <p className="mt-1 text-[13px] leading-[1.45] text-[#555B61]">
                {siteConfig.firmRoleFull}
              </p>
              <p className="mt-1 text-[12.5px] leading-[1.45] text-[#8A8A8A]">
                {siteConfig.locations.join(' · ')}
              </p>
            </div>

            <p className="text-[13px] leading-[1.5] text-[#8A8A8A] md:pb-1 md:text-[13.5px]">
              © {currentYear} {siteConfig.professionalName} and {siteConfig.firmName}. All rights
              reserved.
            </p>
          </Reveal>
        </div>
      </Reveal>
    </footer>
  )
}

export default Footer
