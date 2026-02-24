import { NextRequest, NextResponse } from "next/server"

// IMPORTANT: Admin password is ONLY stored server-side.
// It is NEVER exposed to the client or visible in source code.
// In production, use an environment variable: process.env.ADMIN_PASSWORD
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD 

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { password } = body

    if (!password || typeof password !== "string") {
      return NextResponse.json(
        { success: false, message: "Password is required" },
        { status: 400 }
      )
    }

    if (password === ADMIN_PASSWORD) {
      // Generate a simple session token
      const token = Buffer.from(
        `admin_${Date.now()}_${Math.random().toString(36).substring(2)}`
      ).toString("base64")

      const response = NextResponse.json({ success: true })
      
      // Set HTTP-only cookie so the token is never accessible via JS
      response.cookies.set("admin_session", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 4, // 4 hours
        path: "/",
      })

      return response
    }

    return NextResponse.json(
      { success: false, message: "Invalid password" },
      { status: 401 }
    )
  } catch {
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    )
  }
}
