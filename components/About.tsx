'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Code, Database, Shield, Cpu, TrendingUp, ArrowUpRight } from 'lucide-react'
import useSWR from 'swr'

gsap.registerPlugin(ScrollTrigger)

const fetcher = (url: string) => fetch(url).then(res => res.json())

const About = () => {
  const { data: aboutResponse } = useSWR('/api/about', fetcher)
  const aboutData = aboutResponse?.data

  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect for background text
      if (textRef.current) {
        gsap.to(textRef.current, {
          y: 100,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }

      // Stagger animation for cards
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.skill-card')
        cards.forEach((card: any, index: number) => {
          gsap.fromTo(
            card,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: index * 0.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 30%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Icon mapping for skills
  const iconMap: any = {
    'Full Stack Development': Code,
    'Blockchain & Web3': Shield,
    'DevOps & Cloud': Database,
    'System Architecture': Cpu,
  }

  const defaultSkills = [
    { name: 'Full Stack Development', level: 95, details: 'React, Node.js, Next.js, TypeScript' },
    { name: 'Blockchain & Web3', level: 90, details: 'Solidity, Smart Contracts, ICP, DeFi' },
    { name: 'DevOps & Cloud', level: 85, details: 'Docker, Kubernetes, AWS, CI/CD' },
    { name: 'System Architecture', level: 80, details: 'Microservices, Scalable Systems' },
  ]

  const defaultStats = [
    { value: '15+', label: 'PROJECTS COMPLETED' },
    { value: '1.5+', label: 'YEARS EXPERIENCE' },
    { value: '100%', label: 'CLIENT SATISFACTION' },
  ]

  const skills = aboutData?.skills || defaultSkills
  const stats = aboutData?.stats || defaultStats

  return (
    <section ref={sectionRef} id="about" className="min-h-screen relative overflow-hidden bg-black py-16 sm:py-20 md:py-24 lg:py-32">
      {/* Curved decorative elements */}
      <svg
        className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-10"
        viewBox="0 0 1200 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M950 0 Q 800 200, 950 400 T 900 800"
          stroke="currentColor"
          strokeWidth="2"
          className="text-white"
        />
      </svg>

      <div className="container-width relative z-10 px-4 sm:px-6 md:px-9">
        {/* Large background text */}
        <div ref={textRef} className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1 className="text-[8rem] xs:text-[10rem] sm:text-[12rem] md:text-[15rem] lg:text-[18rem] xl:text-[22rem] font-black text-white/5 leading-none tracking-tighter">
            ABOUT
          </h1>
        </div>

        {/* Section Label */}
        <div className="relative z-10 mb-8 sm:mb-12 md:mb-16">
          <p className="text-xs sm:text-sm tracking-[0.3em] text-gray-500 font-medium mb-3 sm:mb-4">001 / INTRODUCTION</p>
          <div className="w-12 sm:w-16 h-[2px] bg-white"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 mb-16 sm:mb-20 md:mb-24">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8 sm:mb-10 md:mb-12 max-w-4xl">
            {aboutData?.title || 'Crafting Digital Excellence Through Innovation'}
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed">
            {aboutData?.description || "I'm a passionate developer focused on building innovative web applications and blockchain solutions. With expertise spanning full-stack development and decentralized technologies, I bring ideas to life through clean code and intuitive design."}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="relative z-10 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-20 md:mb-24 pb-16 sm:pb-20 md:pb-24 border-b border-white/10">
          {stats.map((stat: any, i: number) => (
            <div key={stat.label} className="group">
              <div className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-3 sm:mb-4 group-hover:text-gray-400 transition-colors duration-300">
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-xs tracking-[0.2em] text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Skills Section */}
        <div className="relative z-10">
          <div className="mb-8 sm:mb-10 md:mb-12">
            <p className="text-xs sm:text-sm tracking-[0.3em] text-gray-500 font-medium mb-3 sm:mb-4">002 / EXPERTISE</p>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">Core Competencies</h3>
          </div>

          <div ref={cardsRef} className="space-y-4">
            {skills.map((skill: any, i: number) => {
              const Icon = iconMap[skill.name] || Code
              return (
                <div
                  key={skill.name}
                  className="skill-card group border border-white/10 hover:border-white/30 transition-all duration-300 p-4 sm:p-6 md:p-8 cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row items-start justify-between mb-4 sm:mb-6 gap-4">
                    <div className="flex items-start gap-4 sm:gap-6 flex-1 w-full">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300 flex-shrink-0">
                        <Icon size={18} className="sm:w-5 sm:h-5 text-white group-hover:text-black" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1 sm:mb-2">{skill.name}</h4>
                        <p className="text-gray-500 text-xs sm:text-sm">{skill.details}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4 ml-14 sm:ml-0">
                      <span className="text-xs sm:text-sm text-gray-600 font-medium">{skill.level}%</span>
                      <ArrowUpRight className="text-gray-600 group-hover:text-white transition-colors" size={18} />
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div className="h-[1px] bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-white transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
