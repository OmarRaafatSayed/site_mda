import NextAuth from "next-auth"
import { authConfig } from "./lib/auth.config"
import { NextResponse } from "next/server"

const { auth: authMiddleware } = NextAuth(authConfig)

export default authMiddleware((req) => {
  try {
    const { pathname } = req.nextUrl
    const session = req.auth

    // ========================================================================
    // PUBLIC ROUTES - No authentication required
    // ========================================================================
    const publicApiRoutes = [
      '/api/auth',          // NextAuth authentication endpoints
      '/api/news',          // Public news articles
      '/api/programs',      // Public training programs catalog
    ]
    
    const isPublicApi = publicApiRoutes.some(route => pathname.startsWith(route))
    
    if (isPublicApi) {
      return NextResponse.next()
    }

    // ========================================================================
    // PROTECTED ROUTES - Authentication required
    // ========================================================================
    const isPlayerProfile = pathname.startsWith('/profile/player')
    const isParentProfile = pathname.startsWith('/profile/parent')
    const isAdminDashboard = pathname.startsWith('/admin')
    const isProtectedPage = isPlayerProfile || isParentProfile || isAdminDashboard
    
    // All /api routes NOT in publicApiRoutes require authentication
    const isProtectedApi = pathname.startsWith('/api')

    // Redirect to login if not authenticated
    if ((isProtectedPage || isProtectedApi) && !session) {
      // For API routes, return 401 instead of redirect
      if (isProtectedApi) {
        return NextResponse.json(
          { error: "Authentication required", message: "يجب تسجيل الدخول" },
          { status: 401 }
        )
      }
      
      // For pages, redirect to login with callback
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('callbackUrl', pathname)
      return NextResponse.redirect(loginUrl)
    }

    // ========================================================================
    // ROLE-BASED ACCESS CONTROL (RBAC)
    // ========================================================================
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

      // Admin API routes - block non-admins
      if (pathname.startsWith('/api/admin') && session.user.accountType !== 'ADMIN') {
        return NextResponse.json(
          { error: "Forbidden", message: "غير مصرح - صلاحيات المدير مطلوبة" },
          { status: 403 }
        )
      }

      // Parent API routes - block non-parents
      if (pathname.startsWith('/api/parent') && session.user.accountType !== 'PARENT') {
        return NextResponse.json(
          { error: "Forbidden", message: "غير مصرح - هذا المسار مخصص لأولياء الأمور فقط" },
          { status: 403 }
        )
      }

      // Player-specific API routes - block non-players
      const playerOnlyRoutes = ['/api/subscription', '/api/training-program']
      const isPlayerOnlyRoute = playerOnlyRoutes.some(route => pathname.startsWith(route))
      
      if (isPlayerOnlyRoute && session.user.accountType !== 'PLAYER') {
        return NextResponse.json(
          { error: "Forbidden", message: "غير مصرح - هذا المسار مخصص للاعبين فقط" },
          { status: 403 }
        )
      }
    }

    return NextResponse.next()
  } catch (error) {
    // v4 crash-proofing: if middleware fails unexpectedly, allow public pages through
    console.error('[middleware] Unexpected error:', error)
    const { pathname } = req.nextUrl
    
    // Block protected paths on error, allow everything else
    if (pathname.startsWith('/admin') || pathname.startsWith('/profile')) {
      return NextResponse.redirect(new URL('/login', req.url))
    }
    
    return NextResponse.next()
  }
})

export const config = {
  matcher: [
    '/profile/:path*',
    '/admin/:path*',
    // Exclude static files AND legacy WordPress uploads
    '/((?!_next/static|_next/image|favicon.ico|wp/).*)',
  ],
}
