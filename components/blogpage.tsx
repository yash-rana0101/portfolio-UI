'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, Clock, ArrowUpRight, Search, Filter, X, TrendingUp, Sparkles } from 'lucide-react'
import useSWR from 'swr'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const fetcher = (url: string) => fetch(url).then((res) => res.json())

interface BlogPageProps {
  initialBlogs?: any[];
}

const BlogPage = ({ initialBlogs }: BlogPageProps) => {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedTag, setSelectedTag] = useState('All')
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const { data: blogsResponse } = useSWR('/api/blogs', fetcher, {
    fallbackData: initialBlogs ? { success: true, data: initialBlogs } : undefined
  })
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

  // Extract unique categories and tags
  const categories = ['All', ...Array.from(new Set(blogs.map((blog: any) => blog.category)))] as string[]
  const allTags = blogs.flatMap((blog: any) => blog.tags || [])
  const tags = ['All', ...Array.from(new Set(allTags))] as string[]

  // Filter blogs based on search and filters
  const hasActiveFilters = searchQuery || selectedCategory !== 'All' || selectedTag !== 'All'

  const filteredBlogs = blogs.filter((blog: any) => {
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory
    const matchesTag = selectedTag === 'All' || (blog.tags || []).includes(selectedTag)
    return matchesSearch && matchesCategory && matchesTag
  })

  // Get featured blog
  const featuredBlog = blogs.find((blog: any) => blog.featured)

  // Get recommended blogs (excluding featured, showing latest 3)
  const recommendedBlogs = blogs
    .filter((blog: any) => !blog.featured)
    .sort((a: any, b: any) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 3)

  // Blogs to display in grid (exclude featured only when no filters are active)
  const displayBlogs = hasActiveFilters ? filteredBlogs : filteredBlogs.filter((blog: any) => !blog.featured)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero section entrance animation
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
          }
        )
      }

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

    return () => ctx.revert()
  }, [blogs, filteredBlogs])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <section
      ref={sectionRef}
      id="blog"
      className="min-h-screen relative overflow-hidden bg-white"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-black opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-black opacity-5 rounded-full blur-3xl"></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>

      <div className="container-width relative z-10 px-4 sm:px-6 md:px-9 py-16 sm:py-20 md:py-24 lg:py-32">
        {/* Hero Section */}
        <div ref={heroRef} className="mb-16 sm:mb-20 md:mb-24">
          {/* Section Label */}
          <div className="mb-8 sm:mb-12">
            <p className="text-xs sm:text-sm tracking-[0.3em] text-gray-500 font-medium mb-3 sm:mb-4">BLOG / INSIGHTS</p>
            <div className="w-12 sm:w-16 h-[2px] bg-black"></div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-black leading-[0.9] mb-6 sm:mb-8">
            EXPLORE
            <br />
            <span className="relative inline-block">
              INSIGHTS
              <div className="absolute -bottom-2 left-0 w-full h-3 bg-black opacity-10"></div>
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mb-12 sm:mb-16">
            Deep dives into blockchain, web development, and emerging technologies.
            Stay ahead with expert insights and practical tutorials.
          </p>

          {/* Search Bar */}
          <div className="max-w-3xl">
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search articles, topics, technologies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-16 pr-6 py-5 border-2 border-black text-black placeholder-gray-400 focus:outline-none focus:border-black bg-white text-base font-medium transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            {/* Filter Toggle & Category Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`flex items-center gap-2 px-5 py-2.5 border-2 transition-all font-medium text-sm ${isFilterOpen
                  ? 'border-black bg-black text-white'
                  : 'border-black bg-white text-black hover:bg-black hover:text-white'
                  }`}
              >
                <Filter size={16} />
                FILTERS
              </button>

              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 border-2 border-black transition-all font-medium text-sm ${selectedCategory === category
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-black hover:text-white'
                    }`}
                >
                  {category.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Tag Filters (Expandable) */}
            {isFilterOpen && (
              <div className="mt-4 p-6 border-2 border-black bg-gray-50 animate-in fade-in slide-in-from-top-5 duration-300">
                <p className="text-xs font-bold tracking-wider text-gray-700 mb-3">FILTER BY TAGS</p>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSelectedTag(tag)}
                      className={`px-4 py-2 border transition-all text-xs font-medium ${selectedTag === tag
                        ? 'border-black bg-black text-white'
                        : 'border-gray-300 bg-white text-gray-700 hover:border-black'
                        }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Results Count */}
            <div className="mt-6">
              <p className="text-sm text-gray-500 font-medium">
                Showing <span className="text-black font-bold">{filteredBlogs.length}</span> {filteredBlogs.length === 1 ? 'article' : 'articles'}
                {(selectedCategory !== 'All' || selectedTag !== 'All' || searchQuery) && (
                  <button
                    onClick={() => {
                      setSelectedCategory('All')
                      setSelectedTag('All')
                      setSearchQuery('')
                    }}
                    className="ml-4 text-black underline hover:no-underline font-bold"
                  >
                    Clear filters
                  </button>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Featured Blog Section */}
        {!hasActiveFilters && featuredBlog && (
          <div className="mb-16 sm:mb-20 md:mb-24">
            <div className="flex items-center gap-3 mb-8">
              <Sparkles className="text-black" size={24} />
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black">FEATURED ARTICLE</h2>
            </div>

            <Link href={`/blog/${featuredBlog.slug}`}>
              <div className="group relative cursor-pointer">
                <div className="absolute -top-3 -left-3 w-12 h-12 bg-black text-white flex items-center justify-center font-black z-10">
                  <Sparkles size={24} />
                </div>

                <div className="border-2 border-black hover:border-gray-500 transition-all duration-300 bg-white overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                    <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden bg-gray-200">
                      <img
                        src={featuredBlog.coverImage}
                        alt={featuredBlog.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-6 right-6 px-4 py-2 bg-black text-white text-xs font-bold">
                        {featuredBlog.category}
                      </div>
                    </div>

                    <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
                          <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            <span>{formatDate(featuredBlog.publishedAt)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock size={16} />
                            <span>{featuredBlog.readTime}</span>
                          </div>
                        </div>

                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-6 group-hover:text-gray-600 transition-colors leading-tight">
                          {featuredBlog.title}
                        </h3>

                        <p className="text-gray-600 mb-6 text-base sm:text-lg leading-relaxed">
                          {featuredBlog.excerpt}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-6">
                          {(featuredBlog.tags || []).map((tag: string) => (
                            <span
                              key={tag}
                              className="px-3 py-1.5 border border-gray-300 text-xs font-medium text-gray-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm font-bold text-black group-hover:gap-4 transition-all">
                        <span className="tracking-wider">READ FEATURED ARTICLE</span>
                        <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Recommended Section */}
        {!hasActiveFilters && recommendedBlogs.length > 0 && (
          <div className="mb-16 sm:mb-20 md:mb-24">
            <div className="flex items-center gap-3 mb-8">
              <TrendingUp className="text-black" size={24} />
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black">TRENDING NOW</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recommendedBlogs.map((blog: any, index: number) => (
                <Link href={`/blog/${blog.slug}`} key={blog.id}>
                  <div className="group relative cursor-pointer h-full">
                    <div className="absolute -top-3 -left-3 w-8 h-8 bg-black text-white flex items-center justify-center font-black text-sm z-10">
                      {index + 1}
                    </div>

                    <div className="border-2 border-black hover:border-gray-500 transition-all duration-300 bg-white overflow-hidden h-full">
                      <div className="relative h-48 overflow-hidden bg-gray-200">
                        <img
                          src={blog.coverImage}
                          alt={blog.title}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                        />
                        <div className="absolute top-3 right-3 px-3 py-1 bg-black text-white text-xs font-bold">
                          {blog.category}
                        </div>
                      </div>

                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-3 text-xs text-gray-500">
                          <Calendar size={12} />
                          <span>{formatDate(blog.publishedAt)}</span>
                        </div>

                        <h3 className="text-lg font-bold text-black mb-2 group-hover:text-gray-600 transition-colors line-clamp-2">
                          {blog.title}
                        </h3>

                        <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                          {blog.excerpt}
                        </p>

                        <div className="flex items-center gap-2 text-xs font-bold text-black">
                          READ MORE
                          <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* All Articles Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Sparkles className="text-black" size={24} />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black">
              {hasActiveFilters ? 'SEARCH RESULTS' : 'ALL ARTICLES'}
            </h2>
          </div>

          {/* Blog Grid */}
          <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 relative z-10">
            {displayBlogs.map((blog: any) => (
              <Link href={`/blog/${blog.slug}`} key={blog.id}>
                <div className="blog-card group relative cursor-pointer h-full">
                  {/* Corner accents */}
                  <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="border-2 border-black group-hover:border-gray-500 transition-all duration-300 bg-white overflow-hidden h-full flex flex-col">
                    {/* Image */}
                    <div className="relative h-[200px] sm:h-[240px] overflow-hidden bg-gray-200">
                      <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                      />

                      <div className="absolute top-4 left-4 px-3 py-1 bg-black text-white text-xs font-bold">
                        {blog.category}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center gap-3 mb-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={14} />
                          <span>{formatDate(blog.publishedAt)}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock size={14} />
                          <span>{blog.readTime}</span>
                        </div>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-black mb-3 group-hover:text-gray-600 transition-colors leading-tight">
                        {blog.title}
                      </h3>

                      <p className="text-gray-600 mb-4 text-sm leading-relaxed flex-grow line-clamp-3">
                        {blog.excerpt}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {(blog.tags || []).slice(0, 2).map((tag: string) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 border border-gray-300 text-xs font-medium text-gray-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Read More Link */}
                      <div className="flex items-center gap-2 pt-4 border-t border-gray-200 text-xs font-bold text-black group-hover:gap-3 transition-all">
                        <span className="tracking-wider">READ MORE</span>
                        <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Empty State */}
          {displayBlogs.length === 0 && (
            <div className="text-center py-20">
              <div className="w-24 h-24 border-4 border-black mx-auto mb-6 flex items-center justify-center">
                <Search size={40} className="text-black" />
              </div>
              <h3 className="text-2xl font-bold text-black mb-3">NO ARTICLES FOUND</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
              <button
                onClick={() => {
                  setSelectedCategory('All')
                  setSelectedTag('All')
                  setSearchQuery('')
                }}
                className="px-8 py-3 bg-black text-white font-bold hover:bg-gray-800 transition-colors"
              >
                CLEAR FILTERS
              </button>
            </div>
          )}
        </div>

        {/* Stats Section */}
        <div className="mt-20 sm:mt-24 md:mt-32 pt-12 sm:pt-14 md:pt-16 border-t-2 border-black">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group cursor-pointer">
              <div className="text-4xl sm:text-5xl md:text-6xl font-black text-black mb-2 group-hover:scale-110 transition-transform duration-300">
                {blogs.length}+
              </div>
              <div className="text-xs sm:text-sm tracking-[0.2em] text-gray-600 font-medium">ARTICLES</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-4xl sm:text-5xl md:text-6xl font-black text-black mb-2 group-hover:scale-110 transition-transform duration-300">
                {categories.length - 1}
              </div>
              <div className="text-xs sm:text-sm tracking-[0.2em] text-gray-600 font-medium">CATEGORIES</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-4xl sm:text-5xl md:text-6xl font-black text-black mb-2 group-hover:scale-110 transition-transform duration-300">
                {tags.length - 1}
              </div>
              <div className="text-xs sm:text-sm tracking-[0.2em] text-gray-600 font-medium">TOPICS</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-4xl sm:text-5xl md:text-6xl font-black text-black mb-2 group-hover:scale-110 transition-transform duration-300">
                ∞
              </div>
              <div className="text-xs sm:text-sm tracking-[0.2em] text-gray-600 font-medium">IDEAS</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BlogPage;
