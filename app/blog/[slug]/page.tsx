import type { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import dbConnect from '@/lib/mongodb'
import { Blog } from '@/models/Portfolio'
import BlogPostClient from '@/components/BlogPostClient'

type Props = {
  params: { slug: string }
}

async function getBlog(slug: string) {
  try {
    await dbConnect()
    const blog = await Blog.findOne({ slug }).lean()
    if (!blog) return null
    return JSON.parse(JSON.stringify(blog))
  } catch (error) {
    console.error("Error fetching blog:", error);
    return null;
  }
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const blog = await getBlog(params.slug)

  if (!blog) {
    return {
      title: 'Blog Not Found',
    }
  }

  const previousImages = (await parent).openGraph?.images || []

  return {
    title: blog.title,
    description: blog.excerpt,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      images: [blog.coverImage, ...previousImages],
      type: 'article',
      publishedTime: blog.publishedAt,
      authors: [blog.author],
      tags: blog.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.excerpt,
      images: [blog.coverImage],
    },
  }
}

export default async function BlogPost({ params }: Props) {
  const blog = await getBlog(params.slug)

  if (!blog) {
    notFound()
  }

  // Increment views
  try {
    await dbConnect()
    await Blog.updateOne({ slug: params.slug }, { $inc: { views: 1 } })
  } catch (e) {
    console.error('Failed to increment views', e)
  }

  return <BlogPostClient blog={blog} />
}
