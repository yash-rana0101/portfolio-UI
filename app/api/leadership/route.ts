import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import { Leadership } from '@/models/Portfolio'
import { withAuth, AuthRequest } from '@/lib/auth'

// GET - Public route to fetch all leadership roles
export async function GET() {
  try {
    await dbConnect()
    const leadership = await Leadership.find().sort({ order: 1, updatedAt: -1 })
    
    return NextResponse.json({
      success: true,
      data: leadership,
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
}

// POST - Protected route to create new leadership role
export const POST = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const body = await req.json()
    const leadership = await Leadership.create(body)

    return NextResponse.json({
      success: true,
      data: leadership,
      message: 'Leadership role created successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})

// PUT - Protected route to update leadership role
export const PUT = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const { id, ...updateData } = await req.json()

    const leadership = await Leadership.findByIdAndUpdate(
      id,
      { ...updateData, updatedAt: Date.now() },
      { new: true }
    )

    if (!leadership) {
      return NextResponse.json(
        { success: false, message: 'Leadership role not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: leadership,
      message: 'Leadership role updated successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})

// DELETE - Protected route to delete leadership role
export const DELETE = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')

    const leadership = await Leadership.findByIdAndDelete(id)

    if (!leadership) {
      return NextResponse.json(
        { success: false, message: 'Leadership role not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Leadership role deleted successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})
