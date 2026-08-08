import { useEffect, useId, useState } from 'react'
import Reveal from './Reveal'

const navItems = [
  { label: 'Financial Control', href: '#financial-control' },
  { label: 'Finance Truths', href: '#finance-truths' },
  { label: 'Services', href: '#services' },
  { label: 'Client Experience', href: '#client-experience' },
  { label: 'How It Works', href: '#how-it-works' },
]

const sectionIds = navItems.map((item) => item.href.slice(1))

function CTAButton({ className = '', onNavigate }) {
  return (
    <a
      href="#contact"
      onClick={onNavigate}
      className={`group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0B3A5B] px-[23px] py-[12px] text-[13.5px] font-medium text-white transition-colors duration-300 hover:bg-[#082A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2 ${className}`}
    >
      <span>Book a Financial Review</span>
      <span className="transition-transform duration-300 group-hover:translate-x-[2px] group-hover:text-[#D9A321]">
        →
      </span>
    </a>
  )
}

function NavLink({ item, active, onNavigate, className = '' }) {
  return (
    <a
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? 'location' : undefined}
      className={`inline-flex items-center border-b-2 text-[14px] font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2 xl:text-[14.5px] 2xl:text-[15px] ${
        active
          ? 'border-[#D9A321] font-semibold text-[#0B3A5B]'
          : 'border-transparent text-[#555B61] hover:text-[#0B3A5B]'
      } ${className}`}
    >
      {item.label}
    </a>
  )
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const menuId = useId()

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!elements.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
          return
        }

        if (window.scrollY < 120) {
          setActiveId('')
        }
      },
      {
        root: null,
        // Offset for sticky navbar (~90px) plus breathing room
        rootMargin: '-100px 0px -45% 0px',
        threshold: [0.15, 0.35, 0.55],
      },
    )

    elements.forEach((el) => observer.observe(el))

    const onScrollTop = () => {
      if (window.scrollY < 80) setActiveId('')
    }

    window.addEventListener('scroll', onScrollTop, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScrollTop)
    }
  }, [])

  useEffect(() => {
    if (!mobileOpen) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const closeMobile = () => setMobileOpen(false)

  return (
    <Reveal
      as="header"
      direction="down"
      distance={10}
      duration={600}
      delay={40}
      threshold={0}
      rootMargin="0px"
      className="sticky top-0 z-50 min-h-[90px] border-b border-[#E9E9E9]/60 bg-white"
    >
      <div className="relative mx-auto flex h-full min-h-[90px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 py-3 md:gap-6 md:px-8 xl:px-[56px]">
        <a
          href="#home"
          className="inline-block shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2"
          aria-label="Go to homepage"
        >
          <span className="block text-[18px] font-semibold leading-[1.05] tracking-[-0.01em] text-[#151515] md:text-[20px]">
            CA Shubham Jindal
          </span>
          <span className="mt-1 block text-[11.5px] font-medium leading-[1.2] tracking-[0.01em] text-[#555B61] md:text-[12px]">
            Founder Partner, JASJ & Associates
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden xl:block">
          <ul className="flex items-center gap-5 2xl:gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <NavLink item={item} active={activeId === item.href.slice(1)} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden xl:block">
          <CTAButton />
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md text-[#151515] transition-colors hover:bg-[#F5F6F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2 xl:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls={menuId}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span
            className={`h-px w-5 bg-current transition-transform duration-200 ${
              mobileOpen ? 'translate-y-[4px] rotate-45' : ''
            }`}
          />
          <span className={`h-px w-5 bg-current transition-opacity duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span
            className={`h-px w-5 bg-current transition-transform duration-200 ${
              mobileOpen ? '-translate-y-[4px] -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      <div
        id={menuId}
        className={`border-t border-[#E9E9E9] bg-white xl:hidden ${
          mobileOpen ? 'block' : 'hidden'
        }`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto w-full max-w-[1440px] px-5 py-4 md:px-8">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <NavLink
                  item={item}
                  active={activeId === item.href.slice(1)}
                  onNavigate={closeMobile}
                  className="w-full py-3 text-[15.5px]"
                />
              </li>
            ))}
          </ul>
          <div className="mt-4 pb-2">
            <CTAButton className="w-full" onNavigate={closeMobile} />
          </div>
        </nav>
      </div>
    </Reveal>
  )
}

export default Header
