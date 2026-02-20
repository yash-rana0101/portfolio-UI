'use client'

import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navigation from '@/components/Navigation'
import BlogPage from '@/components/blogpage'
import Footer from '@/components/Footer'
import Preloader from '@/components/Preloader'

gsap.registerPlugin(ScrollTrigger)

export default function BlogPageWrapper() {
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

    // Loading animation
    setIsLoaded(true)
  }, [])

  return (
    <>
      <Preloader />
      <main className={`transition-opacity bg-white duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <Navigation />
        <div className="pt-20"> {/* Add padding for fixed header */}
          <BlogPage />
        </div>
        <Footer />
      </main>
    </>
  )
}
