import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'

export async function GET() {
  try {
    console.log('Testing MongoDB connection...')
    console.log('MongoDB URI:', process.env.MONGODB_URI?.replace(/:[^:@]+@/, ':****@'))

    await dbConnect()

    return NextResponse.json({
      success: true,
      message: 'MongoDB connection successful!',
      timestamp: new Date().toISOString()
    })
  } catch (error: any) {
    console.error('MongoDB test failed:', error)

    return NextResponse.json({
      success: false,
      error: error.message,
      errorName: error.name,
      hint: 'Check MongoDB Atlas IP whitelist and cluster hostname',
      timestamp: new Date().toISOString()
    }, { status: 500 })
  }
}
