import type { NextAuthConfig } from "next-auth"

/**
 * Sanitizes and validates AUTH_URL/NEXTAUTH_URL
 * Prevents TypeError: Invalid URL when env var lacks protocol
 * Returns valid URL string or undefined (falls back to request headers)
 */
function sanitizeAuthUrl(): string | undefined {
  const raw = process.env.AUTH_URL || process.env.NEXTAUTH_URL
  if (!raw) return undefined

  try {
    const url = new URL(raw)
    if (url.protocol === 'http:' || url.protocol === 'https:') {
      return url.toString()
    }
  } catch {
    console.warn(`[auth.config] Invalid AUTH_URL: "${raw}" — falling back to request headers`)
  }
  return undefined
}

const useSecureCookies = process.env.NODE_ENV === "production"

/**
 * Edge-safe Auth.js configuration
 * Used by both middleware (Edge runtime) and server routes (Node runtime)
 * Does NOT import PrismaAdapter or bcrypt — those are Node-only
 */
export const authConfig: NextAuthConfig = {
  // Always trust the host behind Hostinger's reverse proxy
  trustHost: true,
  
  // Use sanitized URL or let Auth.js detect from request headers
  basePath: '/api/auth',
  
  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },

  cookies: {
    sessionToken: {
      name: `${useSecureCookies ? "__Secure-" : ""}next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: useSecureCookies,
      },
    },
  },

  pages: {
    signIn: "/login",
    error: "/auth/error",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id
        token.accountType = (user as any).accountType
      }
      return token
    },
    async session({ session, token }) {
      if (session.user && token.accountType) {
        session.user.id = token.userId as string
        session.user.accountType = token.accountType as any
      }
      return session
    },
  },

  // Providers added in auth.ts (server-only, needs PrismaAdapter + bcrypt)
  providers: [],
}

// Apply sanitized URL if valid
const sanitizedUrl = sanitizeAuthUrl()
if (sanitizedUrl) {
  // @ts-ignore - Next-auth types don't expose `url` but it's valid
  authConfig.url = sanitizedUrl
}
