'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import useSWR from 'swr'

gsap.registerPlugin(ScrollTrigger)

const fetcher = (url: string) => fetch(url).then((res) => res.json())

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  const { data: projectsResponse } = useSWR('/api/projects', fetcher)
  const projectsData = projectsResponse?.data

  const defaultProjects = [
    {
      id: 1,
      title: 'ChainShift dApp',
      category: 'Blockchain • DeFi',
      description: 'Decentralized finance platform with seamless Web3 integration and smart contract automation',
      image: 'https://res.cloudinary.com/dtgiujxll/image/upload/v1753882750/pzhmybreqkshqw9phxkz.png',
      technologies: ['React', 'Web3.js', 'Solidity', 'Node.js'],
      githubUrl: 'https://github.com/chain-shift/chainshift-website',
      liveUrl: 'https://chainshift.in',
      featured: true,
    },
    {
      id: 2,
      title: 'Rust Wallet',
      category: 'Cryptocurrency • Security',
      description: 'High-performance cryptocurrency wallet with multi-signature support and hardware integration',
      image: 'https://res.cloudinary.com/dtgiujxll/image/upload/v1753882750/afjf3wyfqijpifrv1pcp.png',
      technologies: ['Rust', 'Tauri', 'Bitcoin', 'Ethereum'],
      githubUrl: 'https://github.com/yash-rana0101/rustWallet',
      liveUrl: null,
      featured: false,
    },
    {
      id: 3,
      title: 'Stringly',
      category: 'Social • Web3',
      description: 'Decentralized dating platform with blockchain-verified profiles and secure messaging',
      image: 'https://res.cloudinary.com/dtgiujxll/image/upload/v1753882751/dpzltqm8rjzfzdhnz2qw.png',
      technologies: ['Next.js', 'Solidity', 'IPFS', 'ENS'],
      githubUrl: 'https://github.com/yash-rana0101/stringly',
      liveUrl: 'https://stringly.net',
      featured: false,
    },
    {
      id: 4,
      title: 'Blockchain Voting',
      category: 'Governance • dApp',
      description: 'Transparent voting system with immutable election records and real-time results',
      image: 'https://res.cloudinary.com/dtgiujxll/image/upload/v1753882749/vstffhh3fw7em4an4j5l.png',
      technologies: ['Solidity', 'React', 'Truffle', 'Web3'],
      githubUrl: '#',
      liveUrl: null,
      featured: false,
    },
  ]

  const projects = projectsData || defaultProjects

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

      // Stagger animation for projects
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.project-card')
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

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 py-16 sm:py-20 md:py-24 lg:py-32"
    >
      {/* Curved decorative elements */}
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
        <path
          d="M950 800 Q 800 600, 950 400 T 900 0"
          stroke="currentColor"
          strokeWidth="2"
          className="text-gray-400"
        />
      </svg>

      {/* Floating decorative circles */}
      <div className="absolute top-40 right-20 w-32 h-32 border-2 border-gray-300 rounded-full opacity-30"></div>
      <div className="absolute bottom-40 left-20 w-20 h-20 border-2 border-gray-300 rounded-full opacity-40"></div>
      <div className="absolute top-1/2 right-40 w-16 h-16 bg-gray-300 rounded-full opacity-20"></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>

      <div className="container-width relative z-10 px-4 sm:px-6 md:px-9">
        {/* Large background text */}
        <div ref={textRef} className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1 className="text-[8rem] xs:text-[10rem] sm:text-[12rem] md:text-[15rem] lg:text-[18rem] xl:text-[22rem] font-black text-black/5 leading-none tracking-tighter">
            WORK
          </h1>
        </div>

        {/* Section Label */}
        <div className="relative z-10 mb-8 sm:mb-12 md:mb-16">
          <p className="text-xs sm:text-sm tracking-[0.3em] text-gray-600 font-medium mb-3 sm:mb-4">003 / SELECTED WORKS</p>
          <div className="w-12 sm:w-16 h-[2px] bg-black"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 mb-16 sm:mb-20 md:mb-24">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-black leading-tight mb-8 sm:mb-10 md:mb-12 max-w-4xl">
            Featured Projects
            <br />
            & Recent Work
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed">
            A selection of my recent projects showcasing expertise in blockchain development,
            full-stack applications, and decentralized technologies.
          </p>
        </div>

        {/* Projects Grid */}
        <div ref={cardsRef} className="space-y-6 sm:space-y-8">
          {projects.map((project: any, index: number) => (
            <div
              key={project.id}
              className="project-card group relative"
            >
              {/* Shadow element */}
              <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10"></div>

              {/* Corner brackets */}
              <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute -top-3 -right-3 w-8 h-8 border-t-2 border-r-2 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="border-2 border-black hover:border-gray-400 transition-all duration-300 bg-white overflow-hidden relative">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative h-[250px] xs:h-[300px] sm:h-[350px] md:h-[450px] lg:h-[500px] overflow-hidden bg-gray-200">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    />

                    {/* Diagonal line decoration */}
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {project.featured && (
                      <div className="absolute top-4 sm:top-6 left-4 sm:left-6 px-3 sm:px-4 py-1.5 sm:py-2 bg-black text-white text-[10px] sm:text-xs font-bold tracking-wider">
                        FEATURED
                      </div>
                    )}
                    <div className="absolute top-4 sm:top-6 right-4 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 bg-white border-2 border-black rounded-full flex items-center justify-center group-hover:rotate-180 transition-transform duration-500">
                      <span className="text-xs sm:text-sm font-bold">0{index + 1}</span>
                    </div>

                    {/* Year badge */}
                    <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 px-2.5 sm:px-3 py-1 bg-white/90 backdrop-blur-sm text-black text-[10px] sm:text-xs font-bold">
                      2024
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-between bg-white relative">
                    {/* Decorative corner element inside card */}
                    <div className="absolute top-0 right-0 w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24 border-r-2 border-t-2 border-gray-200 opacity-50"></div>

                    <div>
                      <p className="text-[10px] sm:text-xs tracking-[0.3em] text-gray-500 font-medium mb-3 sm:mb-4 uppercase">
                        {project.category}
                      </p>
                      <h3 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-4 sm:mb-5 md:mb-6 group-hover:text-gray-600 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base md:text-lg leading-relaxed">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-8">
                        {(project.technologies || []).map((tech: string) => (
                          <span
                            key={tech}
                            className="px-4 py-2 border border-black text-xs font-medium tracking-wider text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex gap-4 pt-8 border-t border-gray-200 relative">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm font-medium text-black hover:text-gray-600 transition-colors group/link"
                        >
                          <Github size={18} />
                          <span className="tracking-wider">VIEW CODE</span>
                          <ArrowUpRight size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm font-medium text-black hover:text-gray-600 transition-colors group/link"
                        >
                          <ExternalLink size={18} />
                          <span className="tracking-wider">LIVE SITE</span>
                          <ArrowUpRight size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom decorative section */}
        <div className="relative z-10 mt-20 sm:mt-24 md:mt-32 pt-12 sm:pt-14 md:pt-16 border-t-2 border-black">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="text-center group cursor-pointer">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-black group-hover:scale-110 transition-transform duration-300">
                {projects.length}+
              </div>
              <div className="text-[10px] sm:text-xs tracking-[0.2em] text-gray-600 mt-2">PROJECTS</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-black group-hover:scale-110 transition-transform duration-300">
                100%
              </div>
              <div className="text-[10px] sm:text-xs tracking-[0.2em] text-gray-600 mt-2">SUCCESS RATE</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-black group-hover:scale-110 transition-transform duration-300">
                24/7
              </div>
              <div className="text-[10px] sm:text-xs tracking-[0.2em] text-gray-600 mt-2">AVAILABILITY</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-black group-hover:scale-110 transition-transform duration-300">
                ∞
              </div>
              <div className="text-[10px] sm:text-xs tracking-[0.2em] text-gray-600 mt-2">CREATIVITY</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
