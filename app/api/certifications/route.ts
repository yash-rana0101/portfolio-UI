import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import { Certification } from '@/models/Portfolio'
import { withAuth, AuthRequest } from '@/lib/auth'

// GET - Public route to fetch all certifications
export async function GET() {
  try {
    await dbConnect()
    const certifications = await Certification.find().sort({ order: 1, updatedAt: -1 })
    
    return NextResponse.json({
      success: true,
      data: certifications,
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
}

// POST - Protected route to create new certification
export const POST = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const body = await req.json()
    const certification = await Certification.create(body)

    return NextResponse.json({
      success: true,
      data: certification,
      message: 'Certification created successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})

// PUT - Protected route to update certification
export const PUT = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const { id, ...updateData } = await req.json()

    const certification = await Certification.findByIdAndUpdate(
      id,
      { ...updateData, updatedAt: Date.now() },
      { new: true }
    )

    if (!certification) {
      return NextResponse.json(
        { success: false, message: 'Certification not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: certification,
      message: 'Certification updated successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})

// DELETE - Protected route to delete certification
export const DELETE = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')

    const certification = await Certification.findByIdAndDelete(id)

    if (!certification) {
      return NextResponse.json(
        { success: false, message: 'Certification not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Certification deleted successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})
