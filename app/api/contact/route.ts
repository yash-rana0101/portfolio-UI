import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import { Contact } from '@/models/Portfolio'
import { withAuth, AuthRequest } from '@/lib/auth'

// GET - Public route to fetch contact data
export async function GET() {
  try {
    await dbConnect()
    const contact = await Contact.findOne().sort({ updatedAt: -1 })

    return NextResponse.json({
      success: true,
      data: contact,
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
}

// POST - Protected route to create/update contact data
export const POST = withAuth(async (req: AuthRequest) => {
  try {
    await dbConnect()
    const body = await req.json()

    // Delete existing contact data and create new
    await Contact.deleteMany({})
    const contact = await Contact.create(body)

    return NextResponse.json({
      success: true,
      data: contact,
      message: 'Contact data updated successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    )
  }
})
