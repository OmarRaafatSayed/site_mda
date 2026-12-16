import { auth } from "./lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const { pathname } = req.nextUrl
  const session = req.auth

  // Protected routes
  const isPlayerProfile = pathname.startsWith('/profile/player')
  const isParentProfile = pathname.startsWith('/profile/parent')
  const isAdminDashboard = pathname.startsWith('/admin')
  const isProtected = isPlayerProfile || isParentProfile || isAdminDashboard

  // Redirect to login if not authenticated
  if (isProtected && !session) {
    const loginUrl = new URL('/login', req.url)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Role-based access control
  if (session) {
    // Only ADMIN can access admin dashboard
    if (isAdminDashboard && session.user.accountType !== 'ADMIN') {
      if (session.user.accountType === 'PLAYER') {
        return NextResponse.redirect(new URL('/profile/player', req.url))
      }
      return NextResponse.redirect(new URL('/profile/parent', req.url))
    }

    // PLAYER trying to access parent profile
    if (isParentProfile && session.user.accountType !== 'PARENT') {
      return NextResponse.redirect(new URL('/profile/player', req.url))
    }

    // PARENT trying to access player profile
    if (isPlayerProfile && session.user.accountType !== 'PLAYER') {
      return NextResponse.redirect(new URL('/profile/parent', req.url))
    }
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    '/profile/:path*',
    '/admin/:path*',
    // Exclude static files and API routes
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
