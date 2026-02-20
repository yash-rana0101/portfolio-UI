'use client'

import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Blog from '@/components/Blog'
import Certifications from '@/components/Certifications'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    // GSAP ScrollTrigger integration with Lenis
    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    // Parallax scroll effects between sections
    const sections = gsap.utils.toArray('.section-parallax')
    sections.forEach((section: any, index) => {
      // Single smooth fade and scale animation that works bidirectionally
      gsap.fromTo(
        section,
        {
          opacity: 0,
          scale: 0.96,
          y: 50,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'top 30%',
            scrub: 1,
            toggleActions: 'play none none reverse',
          },
        }
      )
    })

    // Parallax dividers between sections
    const dividers = gsap.utils.toArray('.section-divider')
    dividers.forEach((divider: any) => {
      gsap.fromTo(
        divider,
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: divider,
            start: 'top 85%',
            end: 'top 60%',
            scrub: 0.5,
            toggleActions: 'play none none reverse',
          },
        }
      )
    })

    // Floating parallax decorations
    const floatingElements = gsap.utils.toArray('.floating-decor')
    floatingElements.forEach((element: any, index) => {
      const speed = 50 + (index * 20)
      gsap.to(element, {
        y: -speed,
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      })

      // Rotation effect
      gsap.to(element, {
        rotation: 360,
        duration: 20 + (index * 5),
        repeat: -1,
        ease: 'none',
      })
    })

    // Magnetic effect for buttons
    const magneticElements = document.querySelectorAll('.magnetic')
    magneticElements.forEach((el) => {
      const element = el as HTMLElement
      element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2

        gsap.to(element, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.3,
          ease: 'power2.out',
        })
      })

      element.addEventListener('mouseleave', () => {
        gsap.to(element, {
          x: 0,
          y: 0,
          duration: 0.3,
          ease: 'elastic.out(1, 0.5)',
        })
      })
    })

    // Scroll progress bar update
    const updateScrollProgress = () => {
      const progressBar = document.getElementById('scroll-progress')
      if (progressBar) {
        const scrollPercentage =
          (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
        progressBar.style.width = `${scrollPercentage}%`
      }
    }

    window.addEventListener('scroll', updateScrollProgress)

    // Loading animation
    setIsLoaded(true)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
      window.removeEventListener('scroll', updateScrollProgress)
    }
  }, [])

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        id="scroll-progress"
        className="fixed top-0 left-0 h-px bg-white z-50 shadow-glow-white"
      />

      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 bg-black">
        <div className="noise-overlay" />
        <div className="grid-overlay" />

        {/* Floating parallax decorations */}
        <div className="floating-decor absolute top-[10%] left-[10%] w-20 h-20 border border-white/5 rounded-full"></div>
        <div className="floating-decor absolute top-[30%] right-[15%] w-32 h-32 border border-white/5 rounded-full"></div>
        <div className="floating-decor absolute top-[60%] left-[20%] w-16 h-16 bg-white/5 rounded-full blur-xl"></div>
        <div className="floating-decor absolute top-[80%] right-[25%] w-24 h-24 border border-white/5 rounded-full"></div>
        <div className="floating-decor absolute top-[50%] right-[5%] w-12 h-12 bg-white/5 rounded-full blur-2xl"></div>
      </div>

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className={`transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        {/* Hero Section - Pinned */}
        <div className="section-parallax">
          <Hero />
        </div>

        {/* Scrolling Content - Appears over Hero */}
        <div className="relative z-20">
          {/* Divider - About Transition */}
          <div className="section-divider relative h-32 overflow-hidden bg-gradient-to-b from-transparent via-black/50 to-black">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full max-w-7xl px-9">
                <div className="h-[2px] bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <div className="absolute inset-0 w-3 h-3 bg-white rounded-full animate-ping opacity-75"></div>
              </div>
            </div>
          </div>

          <div className="section-parallax">
            <About />
          </div>

          {/* Divider - Projects Transition */}
          <div className="section-divider relative h-32 overflow-hidden bg-black">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full max-w-7xl px-9">
                <div className="h-[2px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-3 h-3 bg-black border-2 border-white rounded-full"></div>
                <div className="absolute -inset-2 border-2 border-white/30 rounded-full animate-ping"></div>
              </div>
            </div>
          </div>

          <div className="section-parallax">
            <Projects />
          </div>

          {/* Divider - Blog Transition */}
          <div className="section-divider relative h-32 overflow-hidden bg-gradient-to-b from-gray-100 to-white">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full max-w-7xl px-9">
                <div className="h-[2px] bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <div className="absolute inset-0 w-3 h-3 bg-white rounded-full animate-ping opacity-75"></div>
              </div>
            </div>
          </div>

          <div className="section-parallax">
            <Blog />
          </div>

          {/* Divider - Certifications Transition */}
          <div className="section-divider relative h-32 overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100">
            <div className="absolute inset-0 flex items-center justify-center bg-black">
              <div className="w-full max-w-7xl px-9">
                <div className="h-[2px] bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <div className="absolute inset-0 w-3 h-3 bg-white rounded-full animate-ping opacity-75"></div>
              </div>
            </div>
          </div>

          <div className="section-parallax">
            <Certifications />
          </div>

          {/* Divider - Experience Transition */}
          <div className="section-divider relative h-32 overflow-hidden bg-gradient-to-b from-gray-100 to-black">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full max-w-7xl px-9">
                <div className="h-[2px] bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <div className="absolute inset-0 w-3 h-3 bg-white rounded-full animate-ping opacity-75"></div>
              </div>
            </div>
          </div>

          <div className="section-parallax">
            <Experience />
          </div>

          {/* Divider - Contact Transition */}
          <div className="section-divider relative h-32 overflow-hidden bg-black">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full max-w-7xl px-9">
                <div className="h-[2px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-3 h-3 bg-black border-2 border-white rounded-full"></div>
                <div className="absolute -inset-2 border-2 border-white/30 rounded-full animate-ping"></div>
              </div>
            </div>
          </div>

          <div className="section-parallax">
            <Contact />
          </div>

          {/* Footer */}
          <Footer />
        </div>
      </main>
    </>
  )
}
