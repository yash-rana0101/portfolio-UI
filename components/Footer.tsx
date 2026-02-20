'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Github, Linkedin, Twitter, Mail, ArrowUpRight, Heart } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect for background text
      if (textRef.current) {
        gsap.to(textRef.current, {
          y: -50,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }
    }, footerRef)

    return () => ctx.revert()
  }, [])

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      href: 'https://github.com/yash-rana0101',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/ranayash/',
    },
    {
      name: 'Twitter',
      icon: Twitter,
      href: 'https://x.com/0xY4$H',
    },
    {
      name: 'Email',
      icon: Mail,
      href: 'mailto:yashrana9528@gmail.com',
    },
  ]

  const quickLinks = [
    { label: 'ABOUT', href: '#about' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'CERTS', href: '#certifications' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'CONTACT', href: '#contact' },
  ]

  return (
    <footer ref={footerRef} className="relative overflow-hidden bg-black py-16 sm:py-20 md:py-24">
      {/* Curved decorative elements */}
      <svg
        className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10"
        viewBox="0 0 1200 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M250 0 Q 400 200, 250 400 T 300 800"
          stroke="currentColor"
          strokeWidth="2"
          className="text-white"
        />
        <path
          d="M950 800 Q 800 600, 950 400 T 900 0"
          stroke="currentColor"
          strokeWidth="2"
          className="text-white"
        />
      </svg>

      {/* Floating decorative circles */}
      <div className="absolute top-20 right-32 w-24 h-24 border border-white/10 rounded-full"></div>
      <div className="absolute bottom-20 left-20 w-16 h-16 bg-white/5 rounded-full"></div>

      <div className="container-width relative z-10 px-4 sm:px-6 md:px-9">
        {/* Large background text */}
        <div ref={textRef} className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1 className="text-[12rem] sm:text-[15rem] lg:text-[18rem] font-black text-white/5 leading-none tracking-tighter">
            CONNECT
          </h1>
        </div>

        {/* Main Footer Content */}
        <div className="relative z-10">
          {/* Section Label */}
          <div className="mb-16">
            <p className="text-sm tracking-[0.3em] text-gray-500 font-medium mb-4">006 / STAY CONNECTED</p>
            <div className="w-16 h-[2px] bg-white"></div>
          </div>

          {/* CTA Section */}
          <div className="mb-24 max-w-4xl">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8">
              Ready to Start
              <br />
              Your Next Project?
            </h2>
            <p className="text-lg text-gray-400 mb-8 max-w-2xl">
              Let's collaborate and create something amazing together.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-white text-black border-2 border-white px-8 py-5 font-bold tracking-wider hover:bg-black hover:text-white transition-all duration-300 text-sm group"
            >
              <Mail size={18} />
              <span>START A PROJECT</span>
              <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          {/* Footer Grid */}
          <div className="grid md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            {/* Brand Section */}
            <div className="md:col-span-5">
              <div className="text-4xl font-black text-white mb-4">YASH RANA</div>
              <p className="text-gray-400 leading-relaxed mb-8 max-w-md">
                Full Stack & Blockchain Developer crafting innovative digital experiences with clean
                code and modern design.
              </p>

              {/* Contact Info */}
              <div className="space-y-3 mb-8">
                <div>
                  <p className="text-xs tracking-[0.3em] text-gray-500 font-medium mb-1">EMAIL</p>
                  <a
                    href="mailto:yashrana9528@gmail.com"
                    className="text-gray-400 hover:text-white transition-colors inline-flex items-center gap-2 group"
                  >
                    <span>yashrana9528@gmail.com</span>
                    <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
                </div>
                <div>
                  <p className="text-xs tracking-[0.3em] text-gray-500 font-medium mb-1">LOCATION</p>
                  <p className="text-gray-400">Chandigarh, India</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="text-xs tracking-[0.3em] text-gray-500 font-medium mb-6">NAVIGATION</h3>
              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors text-sm font-medium inline-flex items-center gap-2 group"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Links */}
            <div className="md:col-span-4">
              <h3 className="text-xs tracking-[0.3em] text-gray-500 font-medium mb-6">SOCIAL MEDIA</h3>
              <div className="space-y-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all">
                        <Icon size={18} className="group-hover:text-black" />
                      </div>
                      <span className="text-sm font-medium">{social.name}</span>
                      <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all ml-auto" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-500 text-sm">
              © {currentYear} YASH RANA. ALL RIGHTS RESERVED.
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span>BUILT WITH</span>
              <Heart size={14} className="text-white fill-white" />
              <span>USING NEXT.JS & GSAP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Top decorative line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </footer>
  )
}

export default Footer
