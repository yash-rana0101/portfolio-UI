'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, Clock, ArrowLeft, Tag, Eye, Share2, Github, Linkedin } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

gsap.registerPlugin(ScrollTrigger)

interface BlogPost {
  _id: string
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string
  author: string
  category: string
  tags: string[]
  readTime: string
  views: number
  publishedAt: string
  updatedAt: string
  authorImage?: string
  authorLinkedin?: string
  authorGithub?: string
}

interface BlogPostClientProps {
  blog: BlogPost
}

export default function BlogPostClient({ blog }: BlogPostClientProps) {
  const contentRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (blog) {
      const ctx = gsap.context(() => {
        // Animate header
        if (headerRef.current) {
          gsap.fromTo(
            headerRef.current.children,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
            }
          )
        }

        // Animate content
        if (contentRef.current) {
          const paragraphs = contentRef.current.querySelectorAll('p, h1, h2, h3, h4, ul, ol, blockquote, pre')
          gsap.fromTo(
            paragraphs,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.05,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: contentRef.current,
                start: 'top 80%',
              },
            }
          )
        }
      })

      return () => ctx.revert()
    }
  }, [blog])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  }

  const handleShare = async () => {
    if (navigator.share && blog) {
      try {
        await navigator.share({
          title: blog.title,
          text: blog.excerpt,
          url: window.location.href,
        })
      } catch (err) {
        console.log('Error sharing:', err)
      }
    }
  }

  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 pt-32 pb-16 sm:pt-40 sm:pb-20">
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-32 h-32 border-2 border-gray-300 rounded-full opacity-30"></div>
        <div className="absolute bottom-10 left-20 w-20 h-20 border-2 border-gray-300 rounded-full opacity-40"></div>

        <div className="container-width relative z-10 px-4 sm:px-6 md:px-9">
          {/* Back Button */}
          <Link
            href="/#blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-black transition-colors mb-8 group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="tracking-wider">BACK TO BLOG</span>
          </Link>

          {/* Header Content */}
          <div ref={headerRef} className="max-w-4xl">
            {/* Category Badge */}
            <div className="inline-block px-4 py-2 bg-black text-white text-xs font-bold tracking-wider mb-6">
              {blog.category}
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-black leading-tight mb-8">
              {blog.title}
            </h1>

            {/* Excerpt */}
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8">
              {blog.excerpt}
            </p>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 pb-8 border-b-2 border-black">
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{formatDate(blog.publishedAt)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <span>{blog.readTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye size={18} />
                <span>{blog.views} views</span>
              </div>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 hover:text-black transition-colors group"
              >
                <Share2 size={18} className="group-hover:scale-110 transition-transform" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Cover Image */}
      {blog.coverImage && (
        <div className="container-width px-4 sm:px-6 md:px-9 -mt-8 mb-16 relative z-10">
          <div className="relative group">
            <div className="absolute inset-0 bg-black translate-x-3 translate-y-3 opacity-10 -z-10"></div>
            <div className="border-2 border-black overflow-hidden">
              <img
                src={blog.coverImage}
                alt={blog.title}
                className="w-full h-[400px] sm:h-[500px] md:h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <article className="container-width px-4 sm:px-6 md:px-9 pb-20">
        <div className="max-w-4xl mx-auto">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-12">
            {blog.tags.map((tag: string) => (
              <span
                key={tag}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-sm font-medium text-gray-700 hover:border-black hover:text-black transition-colors"
              >
                <Tag size={14} />
                {tag}
              </span>
            ))}
          </div>

          {/* Blog Content */}
          <div
            ref={contentRef}
            className="prose prose-lg max-w-none"
            style={{
              fontSize: '1.125rem',
              lineHeight: '1.8',
            }}
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ node, ...props }) => <h1 className="text-4xl font-bold text-black mt-12 mb-6" {...props} />,
                h2: ({ node, ...props }) => <h2 className="text-3xl font-bold text-black mt-10 mb-5" {...props} />,
                h3: ({ node, ...props }) => <h3 className="text-2xl font-bold text-black mt-8 mb-4" {...props} />,
                h4: ({ node, ...props }) => <h4 className="text-xl font-bold text-black mt-6 mb-3" {...props} />,
                p: ({ node, ...props }) => <p className="text-gray-700 mb-6 leading-relaxed" {...props} />,
                ul: ({ node, ...props }) => <ul className="list-disc pl-6 mb-6 text-gray-700" {...props} />,
                ol: ({ node, ...props }) => <ol className="list-decimal pl-6 mb-6 text-gray-700" {...props} />,
                li: ({ node, ...props }) => <li className="mb-2" {...props} />,
                blockquote: ({ node, ...props }) => (
                  <blockquote className="border-l-4 border-black pl-6 py-2 my-8 italic text-gray-700 bg-gray-50" {...props} />
                ),
                a: ({ node, ...props }) => <a className="text-black font-semibold underline hover:text-gray-700 transition-colors" {...props} />,
                img: ({ node, ...props }) => (
                  <div className="my-8">
                    <img className="w-full h-auto rounded-lg border border-gray-200" {...props} alt={props.alt || 'Blog image'} />
                    {props.title && <p className="text-center text-sm text-gray-500 mt-2">{props.title}</p>}
                  </div>
                ),
                pre: ({ node, ...props }) => <pre className="not-prose my-8" {...props} />,
                code({ node, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '')
                  // eslint-disable-next-line @typescript-eslint/no-unused-vars
                  const { ref, ...rest } = props as any
                  return match ? (
                    <SyntaxHighlighter
                      language={match[1]}
                      style={vscDarkPlus as any}
                      customStyle={{ margin: 0, padding: '1.5rem', backgroundColor: '#111827' }}
                      className="rounded-lg border-2 border-black"
                      {...rest}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className="bg-gray-100 px-1.5 py-0.5 rounded font-mono text-sm text-pink-600 font-medium" {...props}>
                      {children}
                    </code>
                  )
                }
              }}
            >
              {blog.content}
            </ReactMarkdown>
          </div>

          {/* Author Section */}
          <div className="mt-16 p-6 border-2 border-black">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
                <img
                  src="https://res.cloudinary.com/dtgiujxll/image/upload/v1770717408/loo53wwdyx2pkf0lmj0k.png"
                  alt={blog.author}
                  className="w-24 h-24 rounded-full object-cover border-2 border-black flex-shrink-0"
                />
              

              <div className="flex-1">
                <h3 className="text-2xl font-bold text-black ">{blog.author}</h3>
                <p className="text-gray-600 leading-relaxed mb-2">
                  Full-stack developer crafting scalable web apps and empowering the developer community
                </p>

                <div className="flex items-start justify-start sm:justify-start">
                    <Link
                      href="https://github.com/yash-rana0101"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-gray-600 hover:text-black hover:bg-gray-100 rounded-full transition-all"
                    >
                      <Github size={20} />
                    </Link>
                    <Link
                      href="https://www.linkedin.com/in/ranayash/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-gray-600 hover:text-[#0077b5] hover:bg-blue-50 rounded-full transition-all"
                    >
                      <Linkedin size={20} />
                    </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-black text-black font-semibold hover:bg-black hover:text-white transition-colors"
            >
              <ArrowLeft size={18} />
              <span className="tracking-wider">MORE ARTICLES</span>
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  )
}
