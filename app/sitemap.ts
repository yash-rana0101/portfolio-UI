import { MetadataRoute } from 'next'
import dbConnect from '@/lib/mongodb'
import { Blog } from '@/models/Portfolio'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await dbConnect()

  const blogs = await Blog.find({ published: true }).select('slug updatedAt').lean()

  const blogEntries: MetadataRoute.Sitemap = blogs.map((blog: any) => ({
    url: `https://yashrana.online/blog/${blog.slug}`,
    lastModified: blog.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  return [
    {
      url: 'https://yashrana.online',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://yashrana.online/blog',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    ...blogEntries,
  ]
}
