'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CaretDown } from '@phosphor-icons/react'
import Logo from '../Logo'
import NavAnchor from './NavAnchor'
import { ThemeToggle } from '../ThemeToggle'
import { navSections, payDues, utilityLinks } from '@/data/navigation'

const focusRing = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-white'

// Pay dues gets its own button in the bar, so it isn't repeated beside it
const secondaryLinks = utilityLinks.filter((item) => item !== payDues)

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openSection, setOpenSection] = useState<string | null>(null)
  const pathname = usePathname()

  // Close everything on navigation
  useEffect(() => {
    setIsMenuOpen(false)
    setOpenSection(null)
  }, [pathname])

  // Lock page scroll behind the full-screen menu; Escape closes either menu
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsMenuOpen(false)
      setOpenSection(null)
    }
    // The menu and its Close button are hidden at the desktop breakpoint
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onBreakpoint = () => setIsMenuOpen(false)
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpoint)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="fixed top-0 z-50 w-full bg-wrfc-blue text-white">
      <div className="container mx-auto flex h-20 items-center justify-between px-5">
        <Link href="/" aria-label="Washington Rugby home" className={`rounded ${focusRing}`} onClick={closeMenu}>
          <Logo className="h-[76px] w-16" priority />
        </Link>

        {/* Desktop */}
        <nav aria-label="Main" className="hidden items-center lg:flex">
          {navSections.map((section) => {
            const isOpen = openSection === section.label
            return (
              <div
                key={section.label}
                className="relative"
                onMouseEnter={() => setOpenSection(section.label)}
                onMouseLeave={() => setOpenSection(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenSection(section.label)}
                  className={`flex h-20 items-center gap-1.5 px-4 font-heading text-2xl font-bold hover:underline decoration-2 underline-offset-8 ${focusRing}`}
                >
                  {section.label}
                  <CaretDown className={`h-3.5 w-3.5 ${isOpen ? 'rotate-180' : ''}`} weight="bold" />
                </button>
                {isOpen && (
                  <ul className={`absolute left-0 top-full bg-white py-3 text-wrfc-navy shadow-xl ${section.items.length > 6 ? 'grid w-[440px] grid-cols-2' : 'w-60'}`}>
                    {section.items.map((item) => (
                      <li key={item.href}>
                        <NavAnchor
                          item={item}
                          onClick={() => setOpenSection(null)}
                          className="block px-5 py-2.5 font-sans text-base font-medium hover:bg-wrfc-blue-50 focus:outline-none focus-visible:bg-wrfc-blue-50"
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          {secondaryLinks.map((item) => (
            <NavAnchor key={item.href} item={item} className={`hidden rounded font-sans text-sm font-semibold hover:underline xl:block ${focusRing}`} />
          ))}
          <ThemeToggle />
          <NavAnchor item={payDues} className={`flex h-12 items-center bg-white px-5 font-heading text-2xl font-extrabold text-wrfc-blue hover:bg-wrfc-navy hover:text-white ${focusRing}`} />
          <Link href="/membership" className={`flex h-12 items-center bg-wrfc-red px-6 font-heading text-2xl font-extrabold hover:bg-white hover:text-wrfc-red ${focusRing}`}>
            Join
          </Link>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-3 lg:hidden">
          <NavAnchor item={payDues} className={`flex h-11 items-center bg-white px-4 font-heading text-2xl font-extrabold text-wrfc-blue ${focusRing}`} />
          <button
            type="button"
            className={`min-h-[44px] rounded px-2 text-lg font-semibold ${focusRing}`}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav id="mobile-menu" aria-label="Main" className="h-[calc(100dvh-5rem)] overflow-y-auto bg-wrfc-blue px-5 pb-10 lg:hidden">
          <ul>
            {navSections.map((section) => {
              const isOpen = openSection === section.label
              return (
                <li key={section.label} className="border-b-2 border-white/30">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenSection(isOpen ? null : section.label)}
                    className={`flex w-full items-center justify-between py-4 text-left ${focusRing}`}
                  >
                    <span>
                      <span className="block font-heading text-5xl font-extrabold leading-none">{section.label}</span>
                      <span className="mt-1 block font-sans text-base text-wrfc-blue-50">{section.summary}</span>
                    </span>
                    <CaretDown className={`h-6 w-6 shrink-0 ${isOpen ? 'rotate-180' : ''}`} weight="bold" />
                  </button>
                  {isOpen && (
                    <ul className="pb-4">
                      {section.items.map((item) => (
                        <li key={item.href}>
                          <NavAnchor item={item} onClick={closeMenu} className={`flex min-h-[44px] items-center font-sans text-lg font-medium ${focusRing}`} />
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="flex flex-wrap items-center gap-x-6 py-5 font-sans">
            {utilityLinks.map((item) => (
              <NavAnchor key={item.href} item={item} onClick={closeMenu} className={`flex min-h-[44px] items-center text-lg font-semibold ${focusRing}`} />
            ))}
            <ThemeToggle />
          </div>
          <Link href="/membership" onClick={closeMenu} className={`flex h-14 items-center justify-center bg-wrfc-red font-heading text-3xl font-extrabold ${focusRing}`}>
            Join the club
          </Link>
        </nav>
      )}
    </header>
  )
}
