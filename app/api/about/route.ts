import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import { About } from '@/models/Portfolio'
import { withAuth, AuthRequest } from '@/lib/auth'

// GET - Public route to fetch about data
export async function GET() {
  try {
    await dbConnect()
    const about = await About.findOne().sort({ updatedAt: -1 })
    
    return NextResponse.json({
      success: true,
      data: about,
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
}

// POST - Protected route to create/update about data
export const POST = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const body = await req.json()

    // Delete existing about data and create new
    await About.deleteMany({})
    const about = await About.create(body)

    return NextResponse.json({
      success: true,
      data: about,
      message: 'About data updated successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})
