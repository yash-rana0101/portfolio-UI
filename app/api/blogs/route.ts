import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import { Blog } from '@/models/Portfolio'
import { withAuth, AuthRequest } from '@/lib/auth'
import jwt from 'jsonwebtoken'

// GET - Public route to fetch all blogs or a specific blog by slug
export async function GET(req: NextRequest) {
  try {
    await dbConnect()
    const { searchParams } = new URL(req.url)
    const slug = searchParams.get('slug')

    if (slug) {
      // Fetch single blog by slug
      // For single blog, we also might want to allow admin to view drafts/previews
      // But let's keep it simple: if specific slug is requested, return it regardless of published status IF admin?
      // Or just keep public behavior rigid for slug. Let's keep public behavior rigid for now to avoid complexity.
      const blog = await Blog.findOne({ slug, published: true })

      if (!blog) {
        return NextResponse.json(
          { success: false, message: 'Blog not found' },
          { status: 404 }
        )
      }

      // Increment view count
      blog.views = (blog.views || 0) + 1
      await blog.save()

      return NextResponse.json({
        success: true,
        data: blog,
      })
    } else {
      // Check if admin to decide filter
      let filter = { published: true }
      const token = req.headers.get('authorization')?.replace('Bearer ', '')

      if (token) {
        try {
          jwt.verify(token, process.env.JWT_SECRET!)
          // If verification succeeds, show all (empty filter)
          filter = {} as any
        } catch (error) {
          // Invalid token, fallback to published only
        }
      }

      const blogs = await Blog.find(filter).sort({ publishedAt: -1 })

      return NextResponse.json({
        success: true,
        data: blogs,
      })
    }
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
}

// POST - Protected route to create new blog
export const POST = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const body = await req.json()

    // Generate slug from title if not provided
    if (!body.slug) {
      body.slug = body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
    }

    const blog = await Blog.create(body)

    return NextResponse.json({
      success: true,
      data: blog,
      message: 'Blog created successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})

// PUT - Protected route to update blog
export const PUT = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const { id, ...updateData } = await req.json()

    const blog = await Blog.findByIdAndUpdate(
      id,
      { ...updateData, updatedAt: Date.now() },
      { new: true }
    )

    if (!blog) {
      return NextResponse.json(
        { success: false, message: 'Blog not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: blog,
      message: 'Blog updated successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})

// DELETE - Protected route to delete blog
export const DELETE = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')

    const blog = await Blog.findByIdAndDelete(id)

    if (!blog) {
      return NextResponse.json(
        { success: false, message: 'Blog not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Blog deleted successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})
