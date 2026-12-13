import { auth } from "./lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const { pathname } = req.nextUrl
  const session = req.auth

  // Protected routes
  const isPlayerDashboard = pathname.startsWith('/dashboard/player')
  const isParentDashboard = pathname.startsWith('/dashboard/parent')
  const isProtected = isPlayerDashboard || isParentDashboard || pathname.startsWith('/profile')

  // Redirect to login if not authenticated
  if (isProtected && !session) {
    const loginUrl = new URL('/login', req.url)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Role-based access control
  if (session) {
    // PLAYER trying to access parent dashboard
    if (isParentDashboard && session.user.accountType !== 'PARENT') {
      return NextResponse.redirect(new URL('/dashboard/player', req.url))
    }

    // PARENT trying to access player dashboard
    if (isPlayerDashboard && session.user.accountType !== 'PLAYER') {
      return NextResponse.redirect(new URL('/dashboard/parent', req.url))
    }
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*',
    // Exclude static files and API routes
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
