'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Send, Mail, MapPin, CheckCircle2, XCircle, Loader2, Clock, ArrowUpRight } from 'lucide-react'
import emailjs from 'emailjs-com'
import useSWR from 'swr'

gsap.registerPlugin(ScrollTrigger)

const fetcher = (url: string) => fetch(url).then((res) => res.json())

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const { data: contactResponse } = useSWR('/api/contact', fetcher)
  const contactData = contactResponse?.data

  useEffect(() => {
    ScrollTrigger.refresh()
    const timer = setTimeout(() => ScrollTrigger.refresh(), 500)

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

      // Stagger animation for form
      const contactCard = document.querySelector('.contact-card')
      if (contactCard) {
        gsap.fromTo(
          contactCard,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: contactCard,
              start: 'top 85%',
              end: 'top 30%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      await emailjs.send(
        'service_94hzr2e',
        'template_lk54qoo',
        {
          from_name: formState.name,
          from_email: formState.email,
          message: formState.message,
          to_name: 'Yash',
        },
        'EW62cMQWqAj-h_5Kf'
      )
      setStatus('success')
      setFormState({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    } catch (error) {
      console.error('Failed to send email:', error)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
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
      <div className="absolute top-32 right-20 w-32 h-32 border-2 border-gray-300 rounded-full opacity-30"></div>
      <div className="absolute bottom-32 left-32 w-20 h-20 border-2 border-gray-300 rounded-full opacity-40"></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>

      <div className="container-width relative z-10 px-4 sm:px-6 md:px-9">
        {/* Large background text */}
        <div ref={textRef} className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1 className="text-[15rem] sm:text-[18rem] lg:text-[22rem] font-black text-black/5 leading-none tracking-tighter">
            CONTACT
          </h1>
        </div>

        {/* Section Label */}
        <div className="relative z-10 mb-16">
          <p className="text-sm tracking-[0.3em] text-gray-600 font-medium mb-4">006 / GET IN TOUCH</p>
          <div className="w-16 h-[2px] bg-black"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 mb-24">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-black leading-tight mb-8 sm:mb-10 md:mb-12 max-w-4xl">
            Let's Build
            <br />
            Something Together
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
            Have a project in mind? I'm always open to discussing new opportunities, creative
            ideas, or partnerships. Let's connect and bring your vision to life.
          </p>
        </div>

        {/* Content Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 md:gap-12">
          {/* Info Section */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            {/* Contact Cards */}
            <div className="space-y-3 sm:space-y-4">
              <div className="border-2 border-black bg-white p-4 sm:p-5 md:p-6 group hover:border-gray-400 transition-all duration-300">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-black flex items-center justify-center group-hover:bg-black transition-colors duration-300 flex-shrink-0">
                    <Mail className="text-black group-hover:text-white transition-colors" size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-gray-600 font-medium mb-1.5 sm:mb-2">EMAIL</p>
                    <a
                      href={`mailto:${contactData?.email || 'yashrana9528@gmail.com'}`}
                      className="text-sm sm:text-base text-black hover:text-gray-600 transition-colors font-medium flex items-start gap-2 group/link"
                    >
                      <span className="break-all">{contactData?.email || 'yashrana9528@gmail.com'}</span>
                      <ArrowUpRight size={14} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform flex-shrink-0 mt-0.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="border-2 border-black bg-white p-4 sm:p-5 md:p-6 group hover:border-gray-400 transition-all duration-300">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-black flex items-center justify-center group-hover:bg-black transition-colors duration-300 flex-shrink-0">
                    <MapPin className="text-black group-hover:text-white transition-colors" size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-gray-600 font-medium mb-1.5 sm:mb-2">LOCATION</p>
                    <div className="text-sm sm:text-base text-black font-medium">{contactData?.location || 'Chandigarh, India'}</div>
                  </div>
                </div>
              </div>

              <div className="border-2 border-black bg-white p-4 sm:p-5 md:p-6 group hover:border-gray-400 transition-all duration-300">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-black flex items-center justify-center group-hover:bg-black transition-colors duration-300 flex-shrink-0">
                    <Clock className="text-black group-hover:text-white transition-colors" size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-gray-600 font-medium mb-1.5 sm:mb-2">RESPONSE TIME</p>
                    <div className="text-sm sm:text-base text-black font-medium">{contactData?.responseTime || 'Within 24 Hours'}</div>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1">{contactData?.responseMessage || "I'll get back to you as soon as possible"}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="border-t-2 border-black pt-6 sm:pt-8">
              <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-gray-600 font-medium mb-3 sm:mb-4">CONNECT WITH ME</p>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {(contactData?.socialLinks || [
                  { label: 'GITHUB', href: 'https://github.com/yash-rana0101' },
                  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/devop-yash-rana' },
                ]).map(({ label, href }: any) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 sm:px-4 py-1.5 sm:py-2 border-2 border-black text-black text-[10px] sm:text-xs font-bold tracking-wider hover:bg-black hover:text-white transition-colors"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="lg:col-span-7 contact-card">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="border-2 border-black bg-white p-5 sm:p-6 md:p-8 lg:p-10 xl:p-12 space-y-6 sm:space-y-8"
            >
              <div>
                <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-gray-600 font-medium mb-4 sm:mb-6">SEND A MESSAGE</p>
              </div>

              <div className="space-y-5 sm:space-y-6">
                <div>
                  <label htmlFor="name" className="block text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] text-gray-600 font-medium mb-2 sm:mb-3">
                    YOUR NAME *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full bg-white border-2 ${focusedField === 'name' ? 'border-black' : 'border-gray-300'
                      } px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base text-black font-medium focus:outline-none transition-all duration-300 placeholder:text-gray-400`}
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] text-gray-600 font-medium mb-2 sm:mb-3">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full bg-white border-2 ${focusedField === 'email' ? 'border-black' : 'border-gray-300'
                      } px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base text-black font-medium focus:outline-none transition-all duration-300 placeholder:text-gray-400`}
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] text-gray-600 font-medium mb-2 sm:mb-3">
                    YOUR MESSAGE *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows={6}
                    className={`w-full bg-white border-2 ${focusedField === 'message' ? 'border-black' : 'border-gray-300'
                      } px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base text-black font-medium focus:outline-none transition-all duration-300 resize-none placeholder:text-gray-400`}
                    placeholder="Tell me about your project..."
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-black text-white border-2 border-black py-4 sm:py-5 px-6 sm:px-8 font-bold tracking-wider hover:bg-white hover:text-black transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm group"
              >
                {status === 'loading' && <Loader2 size={18} className="animate-spin" />}
                {status === 'success' && <CheckCircle2 size={18} />}
                {status === 'error' && <XCircle size={18} />}
                {status === 'idle' && <Send size={18} />}
                <span>
                  {status === 'loading' && 'SENDING MESSAGE...'}
                  {status === 'success' && 'MESSAGE SENT SUCCESSFULLY!'}
                  {status === 'error' && 'FAILED - TRY AGAIN'}
                  {status === 'idle' && 'SEND MESSAGE'}
                </span>
                {status === 'idle' && (
                  <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                )}
              </button>

              {status === 'success' && (
                <div className="text-center p-3 sm:p-4 border border-gray-300 bg-gray-50">
                  <p className="text-xs sm:text-sm text-gray-600">
                    Thank you for reaching out! I'll respond within 24 hours.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
