import NextAuth, { DefaultSession } from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import CredentialsProvider from "next-auth/providers/credentials"
import { prisma } from "./prisma"
import bcrypt from "bcryptjs"
import type { AccountType } from "@prisma/client"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      accountType: AccountType
    } & DefaultSession["user"]
  }

  interface User {
    accountType: AccountType
  }
}

const useSecureCookies = process.env.NODE_ENV === "production"

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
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
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const user = await prisma.users.findUnique({
          where: { email: credentials.email as string },
        })

        if (!user) {
          return null
        }

        const isValidPassword = await bcrypt.compare(
          credentials.password as string,
          user.passwordHash
        )

        if (!isValidPassword) {
          return null
        }

        // Update lastLogin timestamp
        await prisma.users.update({
          where: { id: user.id },
          data: { updatedAt: new Date() },
        })

        return {
          id: user.id,
          email: user.email,
          name: user.fullName,
          accountType: user.accountType,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id
        token.accountType = user.accountType as AccountType
      }
      return token
    },
    async session({ session, token }) {
      if (session.user && token.accountType) {
        session.user.id = token.userId as string
        session.user.accountType = token.accountType as AccountType
      }
      return session
    },
  },
})
