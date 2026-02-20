import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dbConnect from '@/lib/mongodb'
import { AdminUser } from '@/models/Portfolio'

export async function POST(req: NextRequest) {
  try {
    console.log('Attempting to connect to MongoDB...')
    await dbConnect()
    console.log('MongoDB connected, processing login...')

    const { email, password } = await req.json()

    // Find admin user
    let admin = await AdminUser.findOne({ email })

    // If no admin exists, create one with env credentials (first-time setup)
    if (!admin) {
      if (
        email === process.env.ADMIN_EMAIL &&
        password === process.env.ADMIN_PASSWORD
      ) {
        const hashedPassword = await bcrypt.hash(password, 10)
        admin = await AdminUser.create({
          email,
          password: hashedPassword,
        })
      } else {
        return NextResponse.json(
          { success: false, message: 'Invalid credentials' },
          { status: 401 }
        )
      }
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, admin.password)

    if (!isValidPassword) {
      return NextResponse.json(
        { success: false, message: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: admin._id },
      process.env.JWT_SECRET!,
      { expiresIn: '7d' }
    )

    return NextResponse.json({
      success: true,
      token,
      message: 'Login successful',
    })
  } catch (error: any) {
    console.error('Login error:', error)
    
    // Provide more specific error messages
    let errorMessage = error.message
    if (error.name === 'MongooseServerSelectionError') {
      errorMessage = 'Cannot connect to database. Please check your network connection and MongoDB Atlas whitelist settings.'
    }
    
    return NextResponse.json(
      { success: false, message: errorMessage },
      { status: 500 }
    )
  }
}
