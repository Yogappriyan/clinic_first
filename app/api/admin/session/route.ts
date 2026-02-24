import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const session = request.cookies.get("admin_session")

  if (session && session.value) {
    return NextResponse.json({ authenticated: true })
  }

  return NextResponse.json({ authenticated: false }, { status: 401 })
}

export async function DELETE() {
  const response = NextResponse.json({ success: true })
  response.cookies.delete("admin_session")
  return response
}
