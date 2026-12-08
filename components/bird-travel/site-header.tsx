'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'

const links = [
  { href: '#holidays', label: 'Holidays' },
  { href: '#business-class', label: 'Business class' },
  { href: '#about', label: 'About us' },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-inner mx-auto flex max-w-[1440px] items-center justify-between px-3 md:px-12 lg:px-20">
        <Link href="#top" className="brand" aria-label="Bird Travel home">
          <img className="brand-logo" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Untitled%20design%20%2816%29-eFNriiSkz2gep2lff5YzXra5wEOqpm.png" alt="" />
        </Link>
        <nav className="desktop-nav hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <a href="tel:+442038187475" className="header-phone hidden lg:inline">020 3818 7475</a>
          <Link className="header-cta" href="#enquiry">Make an enquiry <ArrowRight size={14} aria-hidden="true" /></Link>
          <button className="menu-toggle md:hidden" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav md:hidden" aria-label="Mobile navigation">{links.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}<a href="#enquiry" onClick={() => setMenuOpen(false)}>Make an enquiry <ArrowRight size={14} aria-hidden="true" /></a></nav>}
    </header>
  )
}
