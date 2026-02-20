'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Award, ExternalLink, CheckCircle } from 'lucide-react'
import useSWR from 'swr'

gsap.registerPlugin(ScrollTrigger)

const fetcher = (url: string) => fetch(url).then((res) => res.json())

const Certifications = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  const { data: certificationsResponse } = useSWR('/api/certifications', fetcher)
  const certificationsData = certificationsResponse?.data

  const defaultCertifications = [
    {
      id: 1,
      title: 'JavaScript',
      issuer: 'Udemy',
      date: 'Dec 2024',
      credentialId: 'UC-5eccf322-307a-458b-93bb-77e4fb6825e7',
      description: 'Comprehensive certification covering advanced JavaScript concepts, ES6 features, and asynchronous programming.',
      skills: ['Javascript', 'ES6', 'Asynchronous Programming', 'DOM Manipulation', 'APIs'],
      verificationUrl: 'https://udemy-certificate.s3.amazonaws.com/pdf/UC-5eccf322-307a-458b-93bb-77e4fb6825e7.pdf',
      verified: true
    },
    {
      id: 2,
      title: 'MongoDB Certified Developer',
      issuer: 'MongoDB University',
      date: 'Dec 2024',
      credentialId: 'MDBcu26zxdhh3',
      description: 'Certification in MongoDB database design, aggregation framework, and performance optimization techniques.',
      skills: ['MongoDB', 'NoSQL', 'Aggregation', 'Indexing', 'Performance Optimization'],
      verificationUrl: 'https://ti-user-certificates.s3.amazonaws.com/ae62dcd7-abdc-4e90-a570-83eccba49043/459004a1-c570-4c77-8f19-b42fb27ef986-yash-rana-6cb68b42-a3e3-4f8f-92e0-ae0b2fd6f6c3-certificate.pdf',
      verified: true
    },
    {
      id: 3,
      title: 'Rust Programming - Intermediate',
      issuer: 'Microsoft Learn',
      date: '2024',
      credentialId: 'HR-RUST-INT-456',
      description: 'Intermediate level certification demonstrating proficiency in Rust programming language and systems programming.',
      skills: ['Rust', 'Memory Safety', 'Concurrency', 'Systems Programming', 'Performance'],
      verificationUrl: 'https://learn.microsoft.com/en-us/users/yashrana1010/achievements/print/n2et79yf?tab=tab-modules',
      verified: true
    },
    {
      id: 4,
      title: 'SQL Database',
      issuer: 'HackerRank',
      date: 'Jul 2024',
      credentialId: 'e60679902e60',
      description: 'Comprehensive certification covering SQL database design, optimization, and administration across multiple database systems.',
      skills: ['SQL', 'Database Design', 'Query Optimization', 'Data Modeling', 'Performance Tuning'],
      verificationUrl: 'https://www.hackerrank.com/certificates/e60679902e60',
      verified: true
    },
    {
      id: 5,
      title: 'Blockchain Fundamentals',
      issuer: 'LinkedIn Learning',
      date: '2023',
      credentialId: '345be3a92326899c7613c6f630a325384f6b03dff621cb77b9040fcd5e10bb28',
      description: 'Foundation certification covering blockchain technology, distributed ledgers, and cryptocurrency fundamentals.',
      skills: ['Blockchain', 'Distributed Systems', 'Cryptography', 'Consensus Algorithms', 'DLT'],
      verificationUrl: 'https://www.linkedin.com/learning/certificates/345be3a92326899c7613c6f630a325384f6b03dff621cb77b9040fcd5e10bb28',
      verified: true
    },
    {
      id: 6,
      title: 'Kali Linux Certified Professional',
      issuer: 'LinkedIn Learning',
      date: 'Jul 2023',
      credentialId: 'a8b7403f24b4dcfa879ce87ff9cbce0df27cb1627edc706e89fec4eb73461001',
      description: 'Certification in Kali Linux for penetration testing, security auditing, and ethical hacking practices.',
      skills: ['Kali Linux', 'Penetration Testing', 'Security Auditing', 'Ethical Hacking', 'Network Security'],
      verificationUrl: 'https://www.linkedin.com/learning/certificates/a8b7403f24b4dcfa879ce87ff9cbce0df27cb1627edc706e89fec4eb73461001',
      verified: true
    },
    {
      id: 7,
      title: 'Node.js Certified Developer',
      issuer: 'Udemy',
      date: 'Dec 2024',
      credentialId: 'UC-82b4f697-10c0-4277-9b64-0fe49ad81b91',
      description: 'Certification in Node.js application development, including RESTful APIs, Express.js, and asynchronous programming.',
      skills: ['Node.js', 'Express.js', 'RESTful APIs', 'Asynchronous Programming', 'Microservices'],
      verificationUrl: 'https://www.udemy.com/certificate/UC-82b4f697-10c0-4277-9b64-0fe49ad81b91/',
      verified: true
    },
    {
      id: 8,
      title: 'API Security',
      issuer: 'API Academy',
      date: 'Dec 2024',
      credentialId: '155361786',
      description: 'Certification in API security best practices, including authentication, authorization, and secure data handling.',
      skills: ['API Security', 'Authentication', 'Authorization', 'Data Protection', 'OWASP Top 10'],
      verificationUrl: 'https://drive.google.com/file/d/1i3ykKtFnjGc7W3CpAzr4GLisPxft7UhB/view?usp=sharing',
      verified: true
    },
    {
      id: 9,
      title: 'Git & GitHub',
      issuer: 'LinkedIn Learning',
      date: 'Dec 2024',
      credentialId: '751f4d0eade3d63b421157774641b531200d51bd4391d181e867ef77245555e9',
      description: 'Certification in Git version control and GitHub collaboration, including branching, merging, and pull requests.',
      skills: ['Git', 'GitHub', 'Version Control', 'Collaboration', 'Branching'],
      verificationUrl: 'https://www.linkedin.com/learning/certificates/751f4d0eade3d63b421157774641b531200d51bd4391d181e867ef77245555e9',
      verified: true
    }
  ]

  const certifications = certificationsData || defaultCertifications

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

      // Stagger animation for certification cards
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.cert-card')
        cards.forEach((card: any, index: number) => {
          gsap.fromTo(
            card,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: index * 0.05,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                end: 'top 20%',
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
      id="certifications"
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
      <div className="absolute top-40 left-20 w-32 h-32 border-2 border-gray-300 rounded-full opacity-30"></div>
      <div className="absolute bottom-40 right-20 w-20 h-20 border-2 border-gray-300 rounded-full opacity-40"></div>
      <div className="absolute top-1/2 left-40 w-16 h-16 bg-gray-300 rounded-full opacity-20"></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>

      <div className="container-width relative z-10 px-4 sm:px-6 md:px-9">
        {/* Large background text */}
        <div ref={textRef} className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1 className="text-[15rem] sm:text-[18rem] lg:text-[22rem] font-black text-black/5 leading-none tracking-tighter">
            CERTS
          </h1>
        </div>

        {/* Section Label */}
        <div className="relative z-10 mb-8 sm:mb-12 md:mb-16">
          <p className="text-xs sm:text-sm tracking-[0.3em] text-gray-600 font-medium mb-3 sm:mb-4">005 / CERTIFICATIONS</p>
          <div className="w-12 sm:w-16 h-[2px] bg-black"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 mb-16 sm:mb-20 md:mb-24">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-black leading-tight mb-8 sm:mb-10 md:mb-12 max-w-4xl">
            Professional
            <br />
            Certifications
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed">
            Industry-recognized certifications demonstrating expertise in modern technologies,
            blockchain development, and full-stack engineering.
          </p>
        </div>

        {/* Certifications Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 relative z-10">
          {certifications.map((cert: any, index: number) => (
            <div
              key={cert.id}
              className="cert-card group relative"
            >
              {/* Shadow element */}
              <div className="absolute inset-0 bg-black translate-x-1 translate-y-1 opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10"></div>

              {/* Main card */}
              <div className="relative bg-white border-2 border-black p-6 transition-all duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1">
                {/* Number Badge */}
                <div className="absolute -top-3 -left-3 w-10 h-10 bg-black text-white flex items-center justify-center text-sm font-bold">
                  {String(index + 1).padStart(2, '0')}
                </div>

                {/* Verified Badge */}
                {cert.verified && (
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-white border-2 border-black rounded-full flex items-center justify-center">
                    <CheckCircle size={16} className="text-black" />
                  </div>
                )}

                {/* Content */}
                <div className="pt-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-black mb-1 group-hover:underline">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-gray-600 font-medium">{cert.issuer}</p>
                    </div>
                    <Award size={24} className="text-gray-400 flex-shrink-0 ml-2" />
                  </div>

                  <p className="text-sm text-gray-600 mb-4 leading-relaxed line-clamp-2">
                    {cert.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {(cert.skills || []).slice(0, 3).map((skill: string, idx: number) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 bg-gray-100 text-gray-700 border border-gray-300"
                      >
                        {skill}
                      </span>
                    ))}
                    {cert.skills.length > 3 && (
                      <span className="text-xs px-2 py-1 text-gray-500">
                        +{cert.skills.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="text-xs text-gray-500">{cert.date}</span>
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-black font-medium hover:gap-2 transition-all group-hover:underline"
                    >
                      VERIFY
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="relative z-10 mt-16 sm:mt-20 md:mt-24 pt-12 sm:pt-14 md:pt-16 border-t-2 border-black grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-black mb-2">9+</div>
            <div className="text-sm text-gray-600 tracking-wider">CERTIFICATIONS</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-black mb-2">5+</div>
            <div className="text-sm text-gray-600 tracking-wider">PLATFORMS</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-black mb-2">100%</div>
            <div className="text-sm text-gray-600 tracking-wider">VERIFIED</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-black mb-2">2024</div>
            <div className="text-sm text-gray-600 tracking-wider">LATEST</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certifications