'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLAnchorElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Entry animation on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set(navRef.current, { y: -100, opacity: 0 })
      gsap.set(logoRef.current, { scale: 0, opacity: 0 })
      if (linksRef.current) gsap.set(linksRef.current.children, { y: -20, opacity: 0 })
      if (ctaRef.current) gsap.set(ctaRef.current, { scale: 0, opacity: 0 })

      // Create timeline for smooth sequential animations
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // Animate the entire nav bar
      tl.to(navRef.current, { y: 0, opacity: 1, duration: 0.6 })

      // Animate logo
      tl.to(logoRef.current, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.7)' }, '-=0.3')

      // Animate nav links
      if (linksRef.current) {
        tl.to(linksRef.current.children, { y: 0, opacity: 1, duration: 0.4, stagger: 0.08 }, '-=0.2')
      }

      // Animate CTA button
      if (ctaRef.current) {
        tl.to(ctaRef.current, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.7)' }, '-=0.2')
      }
    })

    return () => ctx.revert()
  }, [])

  const navLinks = [
    { href: '/#about', label: 'ABOUT' },
    { href: '/#projects', label: 'PROJECTS' },
    { href: '/blog', label: 'BLOG' },
    { href: '/#certifications', label: 'CERTS' },
    { href: '/#experience', label: 'EXPERIENCE' },
    { href: '/#contact', label: 'CONTACT' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? 'bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm'
        : 'bg-transparent'
        }`}
    >
      <div className="container-width relative z-10 px-4 sm:px-6 md:px-9">
        <div ref={navRef} className="flex items-center justify-between h-20 sm:h-24">
          {/* Logo/Brand */}
          <Link
            ref={logoRef}
            href="/"
            className="flex items-center gap-2 group"
          >
            <div className="relative">
              <div className="text-xl sm:text-2xl font-black text-black tracking-tighter">
                YASH RANA
              </div>
              <div className="h-[2px] w-0 group-hover:w-full bg-black transition-all duration-300"></div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div ref={linksRef} className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-xs lg:text-sm font-semibold text-gray-600 hover:text-black transition-colors group"
              >
                <span>{link.label}</span>
                <div className="absolute -bottom-1 left-0 w-0 h-[2px] bg-black group-hover:w-full transition-all duration-300"></div>
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <Link
            ref={ctaRef}
            href="/#contact"
            className="hidden md:flex items-center gap-2 bg-black text-white text-xs lg:text-sm font-bold px-6 lg:px-8 py-3 hover:gap-3 transition-all duration-300 group relative overflow-hidden"
          >
            <span className="relative z-10">HIRE ME</span>
            <span className="relative z-10 transform group-hover:translate-x-1 transition-transform">→</span>
            <div className="absolute inset-0 bg-gray-800 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center text-black relative group"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5 w-5">
              <span className={`h-[2px] w-full bg-black transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}></span>
              <span className={`h-[2px] w-full bg-black transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`h-[2px] w-full bg-black transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white border-t border-gray-200 transition-all duration-300 ${mobileMenuOpen
          ? 'max-h-screen opacity-100'
          : 'max-h-0 opacity-0 overflow-hidden'
          }`}
      >
        <div className="container-width px-4 sm:px-6 py-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-semibold text-gray-600 hover:text-black hover:bg-gray-50 py-3 px-4 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block bg-black text-white text-sm font-bold py-3 px-4 text-center hover:bg-gray-800 transition-colors mt-4"
          >
            HIRE ME
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
