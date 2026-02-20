'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, ArrowUpRight, Award } from 'lucide-react'
import useSWR from 'swr'

gsap.registerPlugin(ScrollTrigger)

const fetcher = (url: string) => fetch(url).then((res) => res.json())

const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  const { data: experienceResponse } = useSWR('/api/experience', fetcher)
  const experienceData = experienceResponse?.data

  const defaultExperiences = [
    {
      id: 1,
      title: 'Lead Blockchain Developer',
      company: 'ChainShift',
      period: 'Jan 2024 - Present',
      duration: '12 months',
      description:
        'Architecting decentralized finance solutions with focus on smart contract security and scalability. Leading team of 5 developers.',
      achievements: [
        'Reduced gas costs by 40% through optimization',
        'Built multi-signature wallet with $2M+ TVL',
        'Implemented zero-knowledge proof authentication',
      ],
      technologies: ['Solidity', 'Web3.js', 'React', 'Node.js'],
      current: true,
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'Freelance',
      period: 'Aug 2023 - Present',
      duration: '18 months',
      description:
        'Delivering end-to-end solutions for clients ranging from startups to enterprises. Specializing in React, Node.js, and Web3 integrations.',
      achievements: [
        'Completed 15+ projects with 100% client satisfaction',
        'Built responsive applications serving 50K+ users',
        'Integrated payment gateways processing $500K+ monthly',
      ],
      technologies: ['React', 'Node.js', 'TypeScript', 'MongoDB'],
      current: true,
    },
    {
      id: 3,
      title: 'Web Developer Intern',
      company: 'Tech Startup',
      period: 'Jun 2023 - Dec 2023',
      duration: '6 months',
      description:
        'Contributed to core product features using React and TypeScript. Collaborated with design team to implement responsive interfaces.',
      achievements: [
        'Shipped 20+ components to production',
        'Improved page load time by 60%',
        'Implemented real-time collaboration features',
      ],
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
      current: false,
    },
  ]

  const experiences = experienceData || defaultExperiences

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

      // Set initial states for timeline items
      if (timelineRef.current) {
        const items = timelineRef.current.querySelectorAll('.timeline-item')

        // Set initial states
        gsap.set(items, { y: 50, opacity: 0 })

        // Animate each item individually
        items.forEach((item: any, index: number) => {
          gsap.to(item, {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              end: 'top 30%',
              toggleActions: 'play none none reverse',
            },
          })
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="min-h-screen relative overflow-hidden bg-black py-16 sm:py-20 md:py-24 lg:py-32"
    >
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
        <path
          d="M1100 800 Q 950 600, 1100 400 T 1050 0"
          stroke="currentColor"
          strokeWidth="2"
          className="text-white"
        />
      </svg>

      {/* Floating decorative circles */}
      <div className="absolute top-32 left-20 w-24 h-24 border border-white/10 rounded-full"></div>
      <div className="absolute bottom-32 right-32 w-16 h-16 bg-white/5 rounded-full"></div>

      <div className="container-width relative z-10 px-4 sm:px-6 md:px-9">
        {/* Large background text */}
        <div ref={textRef} className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1 className="text-[15rem] sm:text-[18rem] lg:text-[22rem] font-black text-white/5 leading-none tracking-tighter">
            JOURNEY
          </h1>
        </div>

        {/* Section Label */}
        <div className="relative z-10 mb-16">
          <p className="text-sm tracking-[0.3em] text-gray-500 font-medium mb-4">005 / PROFESSIONAL PATH</p>
          <div className="w-16 h-[2px] bg-white"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 mb-24">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8 sm:mb-10 md:mb-12 max-w-4xl">
            Work History
            <br />
            & Experience
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl leading-relaxed">
            A chronological journey through my professional career, showcasing roles, responsibilities,
            and key achievements in blockchain development and full-stack engineering.
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative z-10 space-y-8">
          {experiences.map((exp: any, index: number) => (
            <div
              key={exp.id}
              className="timeline-item group relative"
            >
              <div className="border border-white/10 hover:border-white/30 transition-all duration-300 bg-white/5 backdrop-blur-sm overflow-hidden">
                <div className="p-8 md:p-12">
                  <div className="grid md:grid-cols-12 gap-8">
                    {/* Left Column - Meta Info */}
                    <div className="md:col-span-3 space-y-4">
                      {/* Number Badge */}
                      <div className="inline-flex w-12 h-12 rounded-full border border-white/20 items-center justify-center mb-4">
                        <span className="text-sm font-bold text-white">0{index + 1}</span>
                      </div>

                      <div>
                        <p className="text-xs tracking-[0.3em] text-gray-500 font-medium mb-2">PERIOD</p>
                        <p className="text-sm text-gray-400">{exp.period}</p>
                      </div>

                      <div>
                        <p className="text-xs tracking-[0.3em] text-gray-500 font-medium mb-2">DURATION</p>
                        <p className="text-sm text-gray-400">{exp.duration}</p>
                      </div>

                      {exp.current && (
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white text-black text-xs font-bold tracking-wider">
                          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                          CURRENT
                        </div>
                      )}
                    </div>

                    {/* Right Column - Content */}
                    <div className="md:col-span-9 border-l border-white/10 pl-8 md:pl-12">
                      <div className="mb-8">
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 sm:mb-3 group-hover:text-gray-300 transition-colors">
                          {exp.title}
                        </h3>
                        <div className="flex items-center gap-2 text-xl text-gray-400 mb-6">
                          <span>{exp.company}</span>
                          <ArrowUpRight size={20} className="text-gray-600" />
                        </div>
                        <p className="text-gray-400 leading-relaxed text-lg">
                          {exp.description}
                        </p>
                      </div>

                      {/* Achievements */}
                      <div className="mb-8">
                        <div className="flex items-center gap-2 mb-4">
                          <Award size={16} className="text-gray-500" />
                          <p className="text-xs tracking-[0.3em] text-gray-500 font-medium">KEY ACHIEVEMENTS</p>
                        </div>
                        <div className="space-y-3">
                          {(exp.achievements || []).map((achievement: string, i: number) => (
                            <div key={i} className="flex items-start gap-4 group/achievement">
                              <div className="mt-2 w-1 h-1 rounded-full bg-white/30 group-hover/achievement:bg-white transition-colors"></div>
                              <span className="text-gray-400 group-hover/achievement:text-gray-300 transition-colors">
                                {achievement}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Technologies */}
                      <div>
                        <p className="text-xs tracking-[0.3em] text-gray-500 font-medium mb-4">TECHNOLOGIES</p>
                        <div className="flex flex-wrap gap-2">
                          {(exp.technologies || []).map((tech: string) => (
                            <span
                              key={tech}
                              className="px-3 py-1 border border-white/20 text-xs font-medium text-gray-400 hover:bg-white hover:text-black transition-colors cursor-pointer"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="relative z-10 mt-32 pt-16 border-t border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
              <div className="text-6xl font-black text-white group-hover:scale-110 transition-transform duration-300 mb-2">
                {experiences.length}
              </div>
              <div className="text-xs tracking-[0.2em] text-gray-500">POSITIONS HELD</div>
            </div>
            <div className="group cursor-pointer">
              <div className="text-6xl font-black text-white group-hover:scale-110 transition-transform duration-300 mb-2">
                2+
              </div>
              <div className="text-xs tracking-[0.2em] text-gray-500">YEARS EXPERIENCE</div>
            </div>
            <div className="group cursor-pointer col-span-2 md:col-span-1">
              <div className="text-6xl font-black text-white group-hover:scale-110 transition-transform duration-300 mb-2">
                15+
              </div>
              <div className="text-xs tracking-[0.2em] text-gray-500">PROJECTS DELIVERED</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
