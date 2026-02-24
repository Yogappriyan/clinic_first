import { type NextRequest, NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
  // Admin route protection is handled via server-side API route authentication
  // No client-side middleware protection needed for this app
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
