import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'

export interface AuthRequest extends NextRequest {
  userId?: string
}

export function withAuth(handler: (req: AuthRequest) => Promise<NextResponse>) {
  return async (req: AuthRequest) => {
    try {
      const token = req.headers.get('authorization')?.replace('Bearer ', '')

      if (!token) {
        return NextResponse.json(
          { success: false, message: 'No token provided' },
          { status: 401 }
        )
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string }
      req.userId = decoded.userId

      return handler(req)
    } catch (error) {
      return NextResponse.json(
        { success: false, message: 'Invalid or expired token' },
        { status: 401 }
      )
    }
  }
}
