import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import { Hero } from '@/models/Portfolio'
import { withAuth, AuthRequest } from '@/lib/auth'

// GET - Public route to fetch hero data
export async function GET() {
  try {
    await dbConnect()
    const hero = await Hero.findOne().sort({ updatedAt: -1 })
    
    return NextResponse.json({
      success: true,
      data: hero,
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
}

// POST - Protected route to create/update hero data
export const POST = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const body = await req.json()

    // Delete existing hero data and create new
    await Hero.deleteMany({})
    const hero = await Hero.create(body)

    return NextResponse.json({
      success: true,
      data: hero,
      message: 'Hero data updated successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})
