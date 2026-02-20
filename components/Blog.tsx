'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, Clock, ArrowUpRight, Tag } from 'lucide-react'
import useSWR from 'swr'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const fetcher = (url: string) => fetch(url).then((res) => res.json())

const Blog = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  const { data: blogsResponse } = useSWR('/api/blogs', fetcher)
  const blogsData = blogsResponse?.data

  const defaultBlogs = [
    {
      id: 1,
      title: 'Building Scalable dApps with Web3.js and Solidity',
      slug: 'building-scalable-dapps-web3-solidity',
      excerpt: 'Learn how to build production-ready decentralized applications with modern Web3 stack and best practices.',
      content: '',
      coverImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
      category: 'Blockchain',
      tags: ['Web3', 'Solidity', 'Smart Contracts'],
      readTime: '8 min read',
      publishedAt: '2024-01-15',
      featured: true,
    },
    {
      id: 2,
      title: 'Rust for System Programming: A Practical Guide',
      slug: 'rust-system-programming-guide',
      excerpt: 'Dive deep into Rust programming language and learn how to build high-performance system applications.',
      content: '',
      coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
      category: 'Programming',
      tags: ['Rust', 'Systems', 'Performance'],
      readTime: '10 min read',
      publishedAt: '2024-01-10',
      featured: false,
    },
    {
      id: 3,
      title: 'Microservices Architecture with Node.js',
      slug: 'microservices-architecture-nodejs',
      excerpt: 'Understanding microservices patterns and implementing them with Node.js, Docker, and Kubernetes.',
      content: '',
      coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
      category: 'Backend',
      tags: ['Node.js', 'Microservices', 'Docker'],
      readTime: '12 min read',
      publishedAt: '2024-01-05',
      featured: false,
    },
  ]

  const blogs = blogsData || defaultBlogs

  useEffect(() => {
    // Refresh ScrollTrigger to ensure correct positioning of subsequent sections
    // This fixes the visibility issue where sections below might disappear or overlap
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

      // Stagger animation for blog cards
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.blog-card')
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

    return () => {
      ctx.revert()
      clearTimeout(timer)
    }
  }, [blogs])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <section
      ref={sectionRef}
      id="blog"
      className="min-h-screen relative overflow-hidden bg-black py-16 sm:py-20 md:py-24 lg:py-32"
    >
      {/* Curved decorative elements */}
      <svg
        className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20"
        viewBox="0 0 1200 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M300 800 Q 450 600, 300 400 T 350 0"
          stroke="currentColor"
          strokeWidth="2"
          className="text-neutral-800"
        />
        <path
          d="M900 0 Q 750 200, 900 400 T 850 800"
          stroke="currentColor"
          strokeWidth="2"
          className="text-neutral-800"
        />
      </svg>

      {/* Floating decorative circles */}
      <div className="absolute top-32 left-20 w-24 h-24 border-2 border-neutral-800 rounded-full opacity-30"></div>
      <div className="absolute bottom-32 right-20 w-32 h-32 border-2 border-neutral-800 rounded-full opacity-40"></div>
      <div className="absolute top-1/3 left-40 w-16 h-16 bg-neutral-800 rounded-full opacity-20"></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>

      <div className="container-width relative z-10 px-4 sm:px-6 md:px-9">
        {/* Large background text */}
        <div ref={textRef} className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1 className="text-[8rem] xs:text-[10rem] sm:text-[12rem] md:text-[15rem] lg:text-[18rem] xl:text-[22rem] font-black text-white/5 leading-none tracking-tighter">
            BLOG
          </h1>
        </div>

        {/* Section Label */}
        <div className="relative z-10 mb-8 sm:mb-12 md:mb-16">
          <p className="text-xs sm:text-sm tracking-[0.3em] text-gray-400 font-medium mb-3 sm:mb-4">004 / LATEST ARTICLES</p>
          <div className="w-12 sm:w-16 h-[2px] bg-white"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 mb-16 sm:mb-20 md:mb-24">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8 sm:mb-10 md:mb-12 max-w-4xl">
            Insights & Stories
            <br />
            From My Journey
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed">
            Sharing my knowledge, experiences, and thoughts on blockchain development,
            software engineering, and emerging technologies.
          </p>
        </div>

        {/* Featured Blog (if any) */}
        {blogs.filter((blog: any) => blog.featured).length > 0 && (
          <div className="relative z-10 mb-12 sm:mb-16 md:mb-20">
            {blogs
              .filter((blog: any) => blog.featured)
              .slice(0, 1)
              .map((blog: any) => (
                <Link href={`/blog/${blog.slug}`} key={blog.id}>
                  <div className="group relative cursor-pointer">
                    {/* Shadow element */}
                    <div className="absolute inset-0 bg-white translate-x-3 translate-y-3 opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10"></div>

                    {/* Corner brackets */}
                    <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute -top-3 -right-3 w-10 h-10 border-t-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute -bottom-3 -left-3 w-10 h-10 border-b-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    <div className="border-2 border-neutral-800 hover:border-neutral-500 transition-all duration-300 bg-neutral-900 overflow-hidden">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                        {/* Image */}
                        <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden bg-neutral-800">
                          <img
                            src={blog.coverImage}
                            alt={blog.title}
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                          />

                          <div className="absolute top-6 left-6 px-4 py-2 bg-white text-black text-xs font-bold tracking-wider">
                            FEATURED
                          </div>

                          <div className="absolute top-6 right-6 px-3 py-1.5 bg-black/90 backdrop-blur-sm text-white text-xs font-bold border border-white">
                            {blog.category}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-between bg-neutral-900">
                          <div>
                            <div className="flex items-center gap-4 mb-6 text-sm text-gray-400">
                              <div className="flex items-center gap-2">
                                <Calendar size={16} />
                                <span>{formatDate(blog.publishedAt)}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock size={16} />
                                <span>{blog.readTime}</span>
                              </div>
                            </div>

                            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 group-hover:text-gray-300 transition-colors leading-tight">
                              {blog.title}
                            </h3>

                            <p className="text-gray-400 mb-8 text-base sm:text-lg leading-relaxed">
                              {blog.excerpt}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-8">
                              {(blog.tags || []).map((tag: string) => (
                                <span
                                  key={tag}
                                  className="px-3 py-1.5 border border-neutral-700 text-xs font-medium text-gray-400 hover:border-white hover:text-white transition-colors"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Read More Link */}
                          <div className="flex items-center gap-2 text-sm font-medium text-white group-hover:gap-4 transition-all">
                            <span className="tracking-wider">READ ARTICLE</span>
                            <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        )}

        {/* Blog Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 relative z-10">
          {blogs
            .filter((blog: any) => !blog.featured)
            .map((blog: any) => (
              <Link href={`/blog/${blog.slug}`} key={blog.id}>
                <div className="blog-card group relative cursor-pointer h-full">
                  {/* Shadow element */}
                  <div className="absolute inset-0 bg-white translate-x-2 translate-y-2 opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10"></div>

                  {/* Corner brackets */}
                  <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="border-2 border-neutral-800 hover:border-neutral-500 transition-all duration-300 bg-neutral-900 overflow-hidden h-full flex flex-col">
                    {/* Image */}
                    <div className="relative h-[200px] sm:h-[240px] overflow-hidden bg-neutral-800">
                      <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                      />

                      <div className="absolute top-4 left-4 px-3 py-1 bg-black/90 backdrop-blur-sm text-white text-xs font-bold border border-white">
                        {blog.category}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center gap-3 mb-4 text-xs text-gray-400">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={14} />
                          <span>{formatDate(blog.publishedAt)}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock size={14} />
                          <span>{blog.readTime}</span>
                        </div>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-gray-300 transition-colors leading-tight">
                        {blog.title}
                      </h3>

                      <p className="text-gray-400 mb-4 text-sm leading-relaxed flex-grow line-clamp-3">
                        {blog.excerpt}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {(blog.tags || []).slice(0, 2).map((tag: string) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 border border-neutral-700 text-xs font-medium text-gray-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Read More Link */}
                      <div className="flex items-center gap-2 pt-4 border-t border-neutral-800 text-xs font-medium text-white group-hover:gap-3 transition-all">
                        <span className="tracking-wider">READ MORE</span>
                        <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
        </div>

        {/* Bottom decorative section */}
        <div className="relative z-10 mt-20 sm:mt-24 md:mt-32 pt-12 sm:pt-14 md:pt-16 border-t-2 border-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="text-center group cursor-pointer">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white group-hover:scale-110 transition-transform duration-300">
                {blogs.length}+
              </div>
              <div className="text-[10px] sm:text-xs tracking-[0.2em] text-gray-400 mt-2">ARTICLES</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white group-hover:scale-110 transition-transform duration-300">
                10K+
              </div>
              <div className="text-[10px] sm:text-xs tracking-[0.2em] text-gray-400 mt-2">READERS</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white group-hover:scale-110 transition-transform duration-300">
                5+
              </div>
              <div className="text-[10px] sm:text-xs tracking-[0.2em] text-gray-400 mt-2">CATEGORIES</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white group-hover:scale-110 transition-transform duration-300">
                ∞
              </div>
              <div className="text-[10px] sm:text-xs tracking-[0.2em] text-gray-400 mt-2">IDEAS</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Blog
