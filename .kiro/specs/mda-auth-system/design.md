# Design Document - MDA Auth System

## Overview

نظام مصادقة شامل لموقع MDA Football Club يدعم نوعين من المستخدمين (لاعبين وأولياء أمور) مع dashboard منفصل لكل نوع. النظام مبني على Next.js 16 App Router مع Auth.js v5 و Prisma ORM.

## Architecture

### High-Level Architecture

```
┌─────────────────┐
│   Client Side   │
│  (React 19 +    │
│   Tailwind)     │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│   Next.js 16    │
│   App Router    │
│   + Middleware  │
└────────┬────────┘
         │
         ├──→ ┌──────────────┐
         │    │  Auth.js v5  │
         │    │   (JWT)      │
         │    └──────────────┘
         │
         ↓
┌─────────────────┐
│  Prisma ORM     │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│   PostgreSQL    │
└─────────────────┘
```

### Technology Stack

- **Frontend**: React 19, Tailwind CSS v4, TypeScript
- **Backend**: Next.js 16 App Router, Server Actions
- **Authentication**: Auth.js v5 (NextAuth)
- **Database**: PostgreSQL + Prisma ORM
- **Password Hashing**: bcryptjs
- **Session**: JWT-based with httpOnly cookies
- **Styling**: Tailwind CSS with RTL support

## Data Models

### Database Schema

**User Model**
```prisma
model User {
  id            String        @id @default(cuid())
  email         String        @unique
  passwordHash  String
  accountType   AccountType
  fullName      String
  phone         String?
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt
  playerProfile PlayerProfile?
  parentProfile ParentProfile?
}

enum AccountType {
  PLAYER
  PARENT
}
```

**PlayerProfile Model**
```prisma
model PlayerProfile {
  id              String           @id @default(cuid())
  userId          String           @unique
  user            User             @relation(fields: [userId], references: [id], onDelete: Cascade)
  position        String?
  age             Int?
  physicalLevel   String?
  subscriptionEnd DateTime?
  trainingProgram TrainingProgram?
  parentId        String?
  parent          ParentProfile?   @relation(fields: [parentId], references: [id])
  
  @@index([parentId])
}
```

**ParentProfile Model**
```prisma
model ParentProfile {
  id       String          @id @default(cuid())
  userId   String          @unique
  user     User            @relation(fields: [userId], references: [id], onDelete: Cascade)
  children PlayerProfile[]
}
```

**TrainingProgram Model**
```prisma
model TrainingProgram {
  id          String        @id @default(cuid())
  playerId    String        @unique
  player      PlayerProfile @relation(fields: [playerId], references: [id], onDelete: Cascade)
  title       String
  description String?
  fileUrl     String?
  videoUrl    String?
  uploadedAt  DateTime      @default(now())
  updatedAt   DateTime      @updatedAt
}
```

**Validates: Requirements 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7**

## Authentication Flow

### Registration Flow

```mermaid
sequenceDiagram
    participant U as User
    participant C as Client
    participant S as Server
    participant DB as Database

    U->>C: Visit /register
    C->>U: Show account type selection
    U->>C: Choose PLAYER/PARENT
    C->>U: Show registration form
    U->>C: Submit form data
    C->>S: POST /api/auth/register
    S->>S: Validate input
    S->>S: Check email uniqueness
    S->>S: Hash password (bcrypt)
    S->>DB: Create User + Profile
    DB->>S: Return user data
    S->>S: Create JWT session
    S->>C: Set httpOnly cookie
    C->>U: Redirect to dashboard
```

**Validates: Requirements 3.1-3.17**

### Login Flow

```mermaid
sequenceDiagram
    participant U as User
    participant C as Client
    participant A as Auth.js
    participant DB as Database

    U->>C: Visit /login
    C->>U: Show login form
    U->>C: Enter email + password
    C->>A: signIn('credentials', {email, password})
    A->>DB: Find user by email
    DB->>A: Return user data
    A->>A: Compare password hash
    alt Password valid
        A->>A: Create JWT token
        A->>C: Set httpOnly cookie
        C->>U: Redirect based on accountType
    else Password invalid
        A->>C: Return error
        C->>U: Show error message
    end
```

**Validates: Requirements 4.1-4.11**

### Session Validation

```mermaid
sequenceDiagram
    participant U as User
    participant M as Middleware
    participant A as Auth.js
    participant P as Protected Page

    U->>M: Request /dashboard/*
    M->>A: Verify JWT token
    alt Token valid
        A->>M: Return session data
        M->>M: Check accountType match
        alt Route matches accountType
            M->>P: Allow access
            P->>U: Render page
        else Route mismatch
            M->>U: Redirect to correct dashboard
        end
    else Token invalid
        M->>U: Redirect to /login
    end
```

**Validates: Requirements 7.1-7.10**

## Components and Interfaces

### Page Structure

```
src/
├── app/
│   ├── layout.tsx                    # Root layout with AuthProvider
│   ├── page.tsx                      # Home page
│   ├── login/
│   │   └── page.tsx                  # Login page
│   ├── register/
│   │   └── page.tsx                  # Registration page
│   ├── dashboard/
│   │   ├── player/
│   │   │   ├── page.tsx              # Player dashboard
│   │   │   ├── layout.tsx            # Player layout with sidebar
│   │   │   └── components/
│   │   │       ├── ProfileTab.tsx
│   │   │       ├── TrainingTab.tsx
│   │   │       ├── SubscriptionTab.tsx
│   │   │       └── SettingsTab.tsx
│   │   └── parent/
│   │       ├── page.tsx              # Parent dashboard
│   │       ├── layout.tsx            # Parent layout with sidebar
│   │       └── components/
│   │           ├── ProfileTab.tsx
│   │           ├── ChildrenTab.tsx
│   │           └── SettingsTab.tsx
│   └── api/
│       ├── auth/
│       │   └── [...nextauth]/
│       │       └── route.ts          # Auth.js routes
│       └── profile/
│           └── route.ts              # Profile update API
├── components/
│   ├── AuthProvider.tsx              # Auth.js session provider
│   ├── DashboardSidebar.tsx          # Shared sidebar component
│   ├── ui/                           # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── Tabs.tsx
│   └── forms/
│       ├── LoginForm.tsx
│       └── RegisterForm.tsx
├── lib/
│   ├── auth.ts                       # Auth.js configuration
│   ├── prisma.ts                     # Prisma client singleton
│   └── validations.ts                # Zod schemas for validation
└── middleware.ts                     # Route protection middleware
```

## Key Components

### 1. Auth Configuration (`src/lib/auth.ts`)

```typescript
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "./prisma"
import bcrypt from "bcryptjs"

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
    error: "/auth/error",
  },
  providers: [
    CredentialsProvider({
      credentials: {
        email: { type: "email" },
        password: { type: "password" }
      },
      async authorize(credentials) {
        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        })
        
        if (!user) return null
        
        const valid = await bcrypt.compare(
          credentials.password,
          user.passwordHash
        )
        
        if (!valid) return null
        
        return {
          id: user.id,
          email: user.email,
          name: user.fullName,
          accountType: user.accountType
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id
        token.accountType = user.accountType
      }
      return token
    },
    async session({ session, token }) {
      session.user.id = token.userId
      session.user.accountType = token.accountType
      return session
    }
  }
})
```

**Validates: Requirements 2.1-2.12**

### 2. Middleware (`src/middleware.ts`)

```typescript
import { auth } from "./lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const { pathname } = req.nextUrl
  const session = req.auth
  
  // Protected routes
  const protectedRoutes = ['/dashboard/player', '/dashboard/parent']
  const isProtected = protectedRoutes.some(route => 
    pathname.startsWith(route)
  )
  
  if (isProtected && !session) {
    return NextResponse.redirect(new URL('/login', req.url))
  }
  
  // Role-based access
  if (session) {
    if (pathname.startsWith('/dashboard/player') && 
        session.user.accountType !== 'PLAYER') {
      return NextResponse.redirect(
        new URL('/dashboard/parent', req.url)
      )
    }
    
    if (pathname.startsWith('/dashboard/parent') && 
        session.user.accountType !== 'PARENT') {
      return NextResponse.redirect(
        new URL('/dashboard/player', req.url)
      )
    }
  }
  
  return NextResponse.next()
})

export const config = {
  matcher: ['/dashboard/:path*', '/profile/:path*']
}
```

**Validates: Requirements 7.1-7.10**

### 3. Registration Server Action

```typescript
// src/app/register/actions.ts
'use server'

import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { z } from 'zod'

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).regex(/[A-Z]/).regex(/[0-9]/),
  fullName: z.string().min(2),
  phone: z.string().optional(),
  accountType: z.enum(['PLAYER', 'PARENT']),
  position: z.string().optional(),
  age: z.number().int().min(5).max(100).optional()
})

export async function registerUser(data: z.infer<typeof registerSchema>) {
  // Validate
  const validated = registerSchema.parse(data)
  
  // Check email uniqueness
  const existing = await prisma.user.findUnique({
    where: { email: validated.email }
  })
  
  if (existing) {
    throw new Error('البريد الإلكتروني مسجل مسبقاً')
  }
  
  // Hash password
  const passwordHash = await bcrypt.hash(validated.password, 12)
  
  // Create user + profile
  const user = await prisma.user.create({
    data: {
      email: validated.email,
      passwordHash,
      fullName: validated.fullName,
      phone: validated.phone,
      accountType: validated.accountType,
      ...(validated.accountType === 'PLAYER' && {
        playerProfile: {
          create: {
            position: validated.position,
            age: validated.age
          }
        }
      }),
      ...(validated.accountType === 'PARENT' && {
        parentProfile: {
          create: {}
        }
      })
    }
  })
  
  return { success: true, userId: user.id }
}
```

**Validates: Requirements 3.1-3.17, 9.1-9.14, 12.1-12.10**

## UI Design System

### Color Palette

```css
:root {
  --primary: #2d8a4e;        /* Green */
  --secondary: #c9c5b2;      /* Beige */
  --danger: #ff4444;         /* Red */
  --background: #F7F7F7;     /* Light gray */
  --white: #FFFFFF;
  --border: #E5E5E5;
  --text-dark: #1a1a1a;
  --text-gray: #6b7280;
}
```

### Typography

- **Font Family**: Shubbak (Arabic), system font stack (fallback)
- **Font Sizes**:
  - h1: 2.5rem (40px)
  - h2: 2rem (32px)
  - h3: 1.5rem (24px)
  - body: 1rem (16px)
  - small: 0.875rem (14px)

### Component Styles

**Button Variants**
```tsx
const buttonVariants = {
  primary: "bg-[#2d8a4e] text-white hover:bg-[#246d3d]",
  secondary: "bg-[#c9c5b2] text-gray-800 hover:bg-[#b4b09f]",
  danger: "bg-[#ff4444] text-white hover:bg-[#dd3333]"
}
```

**Card Style**
```tsx
<div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
```

**Input Style**
```tsx
<input className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                   focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] 
                   focus:border-transparent" />
```

**Validates: Requirements 8.1-8.14**

## Dashboard Layouts

### Player Dashboard Structure

```
┌─────────────────────────────────────────────┐
│  Header (Logo + User Menu)                  │
├──────────┬──────────────────────────────────┤
│          │  Profile Tab                     │
│ Sidebar  │  ┌────────────────────────────┐ │
│          │  │ Name: [editable]           │ │
│ • Profile│  │ Email: [readonly]          │ │
│ • Program│  │ Phone: [editable]          │ │
│ • Subscr.│  │ Position: [dropdown]       │ │
│ • Settings│ │ Age: [number]              │ │
│          │  │ Physical Level: [readonly] │ │
│ Logout   │  └────────────────────────────┘ │
│          │                                  │
│          │  [Save Changes Button]           │
└──────────┴──────────────────────────────────┘
```

**Training Program Tab**
- Shows title, description
- Download PDF button (if fileUrl exists)
- Embedded YouTube video (if videoUrl exists)
- "لم يتم رفع برنامج تدريبي بعد" message if no program

**Subscription Tab**
- End date display
- Days remaining (calculated)
- Progress bar
- Warning if < 7 days remaining
- Sessions remaining (from external API)

**Settings Tab**
- Change password form
- Delete account button (with confirmation)

**Validates: Requirements 5.1-5.17**

### Parent Dashboard Structure

```
┌─────────────────────────────────────────────┐
│  Header (Logo + User Menu)                  │
├──────────┬──────────────────────────────────┤
│          │  My Children Tab                 │
│ Sidebar  │  ┌────────────────────────────┐ │
│          │  │ Child 1                    │ │
│ • Profile│  │ Name: Ahmed                │ │
│ • Children│ │ Position: مهاجم           │ │
│ • Settings│ │ Physical Level: متوسط     │ │
│          │  │ Subscription: 2024-12-31   │ │
│ Logout   │  │ [View Details]             │ │
│          │  └────────────────────────────┘ │
│          │  ┌────────────────────────────┐ │
│          │  │ Child 2                    │ │
│          │  │ ...                        │ │
│          │  └────────────────────────────┘ │
└──────────┴──────────────────────────────────┘
```

**Validates: Requirements 6.1-6.14**

## Error Handling

### Error Handling Strategy

### Password Security
- Bcrypt hashing with 12 salt rounds
- Minimum 8 characters
- Must contain uppercase + number
- Never stored as plain text

### Session Security
- JWT tokens stored in httpOnly cookies
- Secure flag in production
- SameSite=Lax for CSRF protection
- 7-day expiration
- Server-side validation on every request

### Input Validation
- Zod schemas for all forms
- Server-side validation (primary)
- Client-side validation (UX)
- SQL injection prevention via Prisma
- XSS prevention via React's escaping

### Route Protection
- Middleware checks on all protected routes
- Role-based access control
- Server-side session verification
- No localStorage/sessionStorage for tokens

**Validates: Requirements 9.1-9.14**

## Error Handling Strategy

### Error Types

1. **Validation Errors**
   - Display inline under form fields
   - Red color (#ff4444)
   - Arabic messages

2. **Authentication Errors**
   - Generic message: "البريد أو كلمة المرور غير صحيحة"
   - Don't reveal if email exists

3. **Database Errors**
   - User-facing: "حدث خطأ، يرجى المحاولة لاحقاً"
   - Log to console for debugging

4. **API Errors**
   - Try-catch blocks in all server actions
   - Fallback UI for failed external API

5. **Page Errors**
   - Custom 404 page
   - Custom 500 error page
   - React Error Boundary

**Validates: Requirements 13.1-13.10**

## Security Measures

### Training Sessions API

```typescript
// src/lib/external-api.ts
export async function getRemainingSessions(playerId: string) {
  try {
    const response = await fetch(
      `${process.env.EXTERNAL_API_ENDPOINT}/sessions/${playerId}`,
      { next: { revalidate: 300 } } // Cache for 5 minutes
    )
    
    if (!response.ok) {
      throw new Error('API unavailable')
    }
    
    const data = await response.json()
    return data.remaining
  } catch (error) {
    console.error('Failed to fetch sessions:', error)
    return null // Will display "غير متوفر حالياً"
  }
}
```

**Validates: Requirements 10.1-10.7**

## Performance Optimizations

1. **Server Components**
   - Use RSC for static content
   - Reduce client-side JavaScript

2. **Data Fetching**
   - Prisma select specific fields
   - Avoid N+1 queries
   - Use includes for relations

3. **Caching**
   - JWT session (no DB lookups)
   - Next.js route caching
   - External API response caching

4. **Code Splitting**
   - Dynamic imports for heavy components
   - Lazy load dashboard tabs

5. **Image Optimization**
   - Next.js Image component
   - WebP format
   - Lazy loading

**Validates: Requirements 14.1-14.10**

## Accessibility Features

- Semantic HTML (header, nav, main, aside)
- Alt text for images
- Proper heading hierarchy
- Focus indicators (ring-2 ring-primary)
- Keyboard navigation
- ARIA labels for icon buttons
- Form labels with htmlFor
- 4.5:1 contrast ratio
- Skip to main content link
- Screen reader friendly error messages

**Validates: Requirements 15.1-15.10**

## Responsive Design

### Breakpoints

```typescript
const breakpoints = {
  mobile: '320px - 767px',
  tablet: '768px - 1023px',
  laptop: '1024px - 1919px',
  desktop: '1920px+'
}
```

### Mobile Adaptations

- Sidebar → Hamburger menu or bottom tabs
- Stack form fields vertically
- Full-width buttons
- Larger touch targets (min 44x44px)
- Collapsible sections

**Validates: Requirements 8.9-8.10**

## Testing Strategy

### Unit Tests
- Validation functions (Zod schemas)
- Password hashing/comparison
- Utility functions

### Integration Tests
- Registration flow
- Login flow
- Dashboard data fetching
- Profile updates

### E2E Tests
- Complete user journey (register → login → dashboard)
- Role-based access
- Form validation
- Error states

### Manual Testing Checklist
- [ ] Register as PLAYER
- [ ] Register as PARENT
- [ ] Login with valid credentials
- [ ] Login with invalid credentials
- [ ] Access player dashboard
- [ ] Access parent dashboard
- [ ] Edit profile
- [ ] Change password
- [ ] View training program
- [ ] View subscription details
- [ ] View children list (parent)
- [ ] Protected route redirects
- [ ] Role mismatch redirects
- [ ] Logout
- [ ] RTL display
- [ ] Mobile responsive
- [ ] Keyboard navigation
- [ ] Screen reader compatibility

## Deployment Checklist

- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] NEXTAUTH_SECRET generated
- [ ] HTTPS enabled
- [ ] Secure cookies enabled
- [ ] Error tracking setup
- [ ] Performance monitoring
- [ ] Database backups configured
- [ ] Rate limiting enabled (future)

## Future Enhancements

1. Admin Dashboard
2. Email verification
3. Password reset via email
4. Profile image upload
5. Email notifications
6. Multi-language support
7. Social login (Google/Facebook)
8. Two-factor authentication
9. Activity logs
10. Data export feature
