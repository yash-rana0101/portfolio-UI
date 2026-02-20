import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import { Experience } from '@/models/Portfolio'
import { withAuth, AuthRequest } from '@/lib/auth'

// GET - Public route to fetch all experiences
export async function GET() {
  try {
    await dbConnect()
    const experiences = await Experience.find().sort({ order: 1, updatedAt: -1 })
    
    return NextResponse.json({
      success: true,
      data: experiences,
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
}

// POST - Protected route to create new experience
export const POST = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const body = await req.json()
    const experience = await Experience.create(body)

    return NextResponse.json({
      success: true,
      data: experience,
      message: 'Experience created successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})

// PUT - Protected route to update experience
export const PUT = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const { id, ...updateData } = await req.json()

    const experience = await Experience.findByIdAndUpdate(
      id,
      { ...updateData, updatedAt: Date.now() },
      { new: true }
    )

    if (!experience) {
      return NextResponse.json(
        { success: false, message: 'Experience not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: experience,
      message: 'Experience updated successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})

// DELETE - Protected route to delete experience
export const DELETE = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')

    const experience = await Experience.findByIdAndDelete(id)

    if (!experience) {
      return NextResponse.json(
        { success: false, message: 'Experience not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Experience deleted successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})
