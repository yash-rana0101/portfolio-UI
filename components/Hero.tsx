'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Download, Mail, Github, Linkedin, ArrowDown } from 'lucide-react'
import useSWR from 'swr'
import {
  SiReact,
  SiNodedotjs,
  SiTypescript,
  SiMongodb,
  SiDocker,
  SiGit,
  SiNextdotjs,
  SiPostgresql,
  SiGraphql,
  SiTailwindcss
} from 'react-icons/si'
import { VscVscode } from "react-icons/vsc";
import myPhoto from '../app/assets/yashRana.png'
import { FaAws } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger)

const fetcher = (url: string) => fetch(url).then(res => res.json())

const Hero = () => {
  const { data: heroResponse } = useSWR('/api/hero', fetcher)
  const heroData = heroResponse?.data

  const heroRef = useRef<HTMLElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const roleRef = useRef<HTMLDivElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)
  const socialButtonsRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  const floatingTechRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    // Marquee animation - separate effect to prevent revert issues
    let marqueeAnimation: gsap.core.Tween | null = null

    if (marqueeRef.current) {
      gsap.set(marqueeRef.current, { x: 0 })

      marqueeAnimation = gsap.to(marqueeRef.current, {
        x: '-50%',
        duration: 40,
        ease: 'none',
        repeat: -1,
      })
    }

    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set(roleRef.current, { y: -30, opacity: 0 })
      gsap.set(textRef.current, { scale: 1.2, opacity: 0 })
      gsap.set(photoRef.current, { scale: 0.8, opacity: 0 })
      gsap.set(scrollIndicatorRef.current, { y: 30, opacity: 0 })
      if (socialButtonsRef.current) gsap.set(socialButtonsRef.current.children, { scale: 0, opacity: 0 })

      // Entry animations on page load with single timeline
      const entryTl = gsap.timeline({
        delay: 0.1,
        defaults: { ease: 'power3.out' }
      })

      // Animate role text
      entryTl.to(roleRef.current, { y: 0, opacity: 1, duration: 0.6 })

      // Animate large background text
      entryTl.to(textRef.current, { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.4')

      // Animate photo
      entryTl.to(photoRef.current, { scale: 1, opacity: 1, duration: 0.8 }, '-=0.6')

      // Animate scroll indicator
      entryTl.to(scrollIndicatorRef.current, { y: 0, opacity: 1, duration: 0.5 }, '-=0.3')

      // Animate social buttons
      if (socialButtonsRef.current) {
        entryTl.to(socialButtonsRef.current.children, {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: 'back.out(1.7)'
        }, '-=0.3')
      }

      // Floating technology elements animations
      floatingTechRef.current.forEach((el, index) => {
        if (el) {
          // Set initial random position
          gsap.set(el, { opacity: 0 })

          // Fade in
          gsap.to(el, {
            opacity: 0.12,
            duration: 1,
            delay: 1 + index * 0.1
          })

          // Create random floating animation
          gsap.to(el, {
            y: `random(-30, 30)`,
            x: `random(-20, 20)`,
            rotation: `random(-15, 15)`,
            duration: `random(8, 15)`,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: index * 0.2
          })
        }
      })

      // Create a unified timeline for scroll animations to prevent jitter
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '+=100%',
          pin: true,
          pinSpacing: false,
          scrub: 1,
        }
      })

      // Add all animations to the same timeline with explicit from/to values
      tl.fromTo(heroRef.current, {
        opacity: 1,
        scale: 1,
      }, {
        opacity: 0.3,
        scale: 0.95,
        ease: 'none',
      }, 0)

      if (photoRef.current) {
        tl.fromTo(photoRef.current, {
          scale: 1,
          opacity: 1,
        }, {
          scale: 1.1,
          opacity: 0.4,
          ease: 'none',
        }, 0)
      }

      if (textRef.current) {
        tl.fromTo(textRef.current, {
          y: 0,
          opacity: 1,
        }, {
          y: -100,
          opacity: 0.2,
          ease: 'none',
        }, 0)
      }
    }, heroRef)

    return () => {
      ctx.revert()
      if (marqueeAnimation) {
        marqueeAnimation.kill()
      }
    }
  }, [])

  return (
    <section
      ref={heroRef}
      id="home"
      className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100"
    >
      {/* Curved decorative element */}
      <svg
        className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20"
        viewBox="0 0 1200 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M250 0 Q 400 200, 250 400 T 300 800"
          stroke="currentColor"
          strokeWidth="2"
          className="text-gray-400"
        />
      </svg>

      {/* Floating Technology Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* React */}
        <div ref={el => { if (el) floatingTechRef.current[0] = el }} className="absolute top-[15%] left-[8%]">
          <SiReact className="text-6xl sm:text-7xl md:text-8xl text-black" />
        </div>

        {/* Node.js */}
        <div ref={el => { if (el) floatingTechRef.current[1] = el }} className="absolute top-[25%] right-[12%]">
          <SiNodedotjs className="text-5xl sm:text-6xl md:text-7xl text-black" />
        </div>

        {/* VS Code */}
        <div ref={el => { if (el) floatingTechRef.current[2] = el }} className="absolute top-[60%] left-[5%]">
          <VscVscode className="text-4xl sm:text-5xl md:text-6xl text-black" />
        </div>

        {/* TypeScript */}
        <div ref={el => { if (el) floatingTechRef.current[3] = el }} className="absolute bottom-[20%] right-[8%]">
          <SiTypescript className="text-5xl sm:text-6xl md:text-7xl text-black" />
        </div>

        {/* MongoDB */}
        <div ref={el => { if (el) floatingTechRef.current[4] = el }} className="absolute top-[35%] left-[15%]">
          <SiMongodb className="text-4xl sm:text-5xl md:text-6xl text-black" />
        </div>

        {/* Docker */}
        <div ref={el => { if (el) floatingTechRef.current[5] = el }} className="absolute top-[70%] right-[18%]">
          <SiDocker className="text-5xl sm:text-6xl md:text-7xl text-black" />
        </div>

        {/* Git */}
        <div ref={el => { if (el) floatingTechRef.current[6] = el }} className="absolute bottom-[35%] left-[12%]">
          <SiGit className="text-4xl sm:text-5xl md:text-6xl text-black" />
        </div>

        {/* Next.js */}
        <div ref={el => { if (el) floatingTechRef.current[7] = el }} className="absolute top-[45%] right-[5%]">
          <SiNextdotjs className="text-5xl sm:text-6xl md:text-7xl text-black" />
        </div>

        {/* PostgreSQL */}
        <div ref={el => { if (el) floatingTechRef.current[8] = el }} className="absolute bottom-[15%] left-[20%]">
          <SiPostgresql className="text-4xl sm:text-5xl md:text-6xl text-black" />
        </div>

        {/* AWS */}
        <div ref={el => { if (el) floatingTechRef.current[9] = el }} className="absolute top-[80%] right-[25%]">
          <FaAws className="text-5xl sm:text-6xl md:text-7xl text-black" />
        </div>

        {/* GraphQL */}
        <div ref={el => { if (el) floatingTechRef.current[10] = el }} className="absolute top-[10%] right-[20%]">
          <SiGraphql className="text-4xl sm:text-5xl md:text-6xl text-black" />
        </div>

        {/* Tailwind */}
        <div ref={el => { if (el) floatingTechRef.current[11] = el }} className="absolute bottom-[45%] right-[10%]">
          <SiTailwindcss className="text-4xl sm:text-5xl md:text-6xl text-black" />
        </div>
      </div>

      {/* Animated marquee background text */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full overflow-hidden pointer-events-none z-0 opacity-[0.08]">
        <div ref={marqueeRef} className="flex whitespace-nowrap will-change-transform">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex items-center">
              <span
                className="text-[8rem] xs:text-[10rem] sm:text-[14rem] md:text-[18rem] lg:text-[24rem] xl:text-[28rem] font-black text-black leading-none tracking-tighter whitespace-nowrap"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                {heroData?.marqueeText || 'FULL STACK'} &nbsp;&nbsp;
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="container-width relative z-10 px-4 sm:px-6 md:px-9 h-screen flex flex-col">
        {/* Top section with role */}
        <div ref={roleRef} className="pt-24 sm:pt-28 md:pt-32">
          <p className="text-sm sm:text-base text-gray-600 font-medium whitespace-pre-line">
            {heroData?.title}
          </p>
        </div>

        {/* Main content - centered */}
        <div className="flex-1 flex items-center justify-center relative">
          {/* Large text background */}
          <div ref={textRef} className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h1 className="text-[5rem] xs:text-[7rem] sm:text-[10rem] md:text-[12rem] lg:text-[16rem] xl:text-[20rem] font-black text-black leading-none tracking-tighter opacity-100 whitespace-nowrap">
              {heroData?.name}
            </h1>
          </div>

          {/* Photo positioned in center */}
          <div ref={photoRef} className="relative z-20">
            <div className="w-[280px] h-[350px] xs:w-[320px] xs:h-[400px] sm:w-[400px] sm:h-[500px] md:w-[500px] md:h-[600px] lg:w-[700px] lg:h-[850px] xl:w-[900px] xl:h-[900px] overflow-hidden">
              <img
                src={heroData?.photoUrl || myPhoto.src}
                alt={heroData?.name || "Yash Rana"}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div ref={scrollIndicatorRef} className="absolute bottom-6 right-4 sm:bottom-8 sm:right-8 md:bottom-10 md:right-10 flex flex-col items-end gap-2">
          <span className="text-xs sm:text-sm text-gray-600 font-medium hidden sm:block">{heroData?.scrollIndicatorText || 'Scroll down'}</span>
          <ArrowDown className="text-gray-600" size={24} strokeWidth={1.5} />
        </div>
      </div>

      {/* Floating action buttons */}
      <div ref={socialButtonsRef} className="fixed bottom-6 left-4 sm:bottom-8 sm:left-6 md:bottom-10 md:left-10 z-30 flex gap-2 sm:gap-3">
        {[
          { icon: Github, href: 'https://github.com/yash-rana0101' },
          { icon: Linkedin, href: 'https://www.linkedin.com/in/ranayash' },
          { icon: Mail, href: 'mailto:ranayash812@gmail.com' },
        ].map(({ icon: Icon, href }) => (
          <a
            key={href}
            href={href}
            target={href.startsWith('mailto') ? undefined : '_blank'}
            rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
            className="w-12 h-12 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-700 hover:bg-black hover:text-white hover:border-black transition-all duration-300 shadow-lg"
          >
            <Icon size={20} />
          </a>
        ))}
      </div>
    </section>
  )
}

export default Hero
