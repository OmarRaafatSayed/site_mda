# Implementation Plan: MDA Auth System

## Overview

نظام مصادقة كامل لموقع MDA Football Club يتضمن 23 مجموعة مهام رئيسية تغطي قاعدة البيانات، المصادقة، الواجهات، الأمان، والاختبار.

## Tasks

### 1. Database Setup & Schema
- [ ] 1.1 Install dependencies (Prisma, bcryptjs, Auth.js)
  _Requirements: 1.1, 2.1_
- [ ] 1.2 Create Prisma schema with User, PlayerProfile, ParentProfile, TrainingProgram models
  _Requirements: 1.2, 1.3, 1.4, 1.5_
- [ ] 1.3 Configure PostgreSQL connection (DATABASE_URL)
  _Requirements: 1.1_
- [ ] 1.4 Run Prisma migration to create tables
  _Requirements: 1.1_
- [ ] 1.5 Create Prisma client singleton (src/lib/prisma.ts)
  _Requirements: 1.1_
- [ ] 1.6 Verify database schema with indexes and relationships
  _Requirements: 1.6, 1.7_

## 2. Authentication Core Setup
- [ ] 2.1 Install next-auth@beta and @auth/prisma-adapter
  _Requirements: 2.1_
- [ ] 2.2 Create Auth.js configuration (src/lib/auth.ts)
  _Requirements: 2.2, 2.3, 2.4_
- [ ] 2.3 Configure Credentials Provider with email/password
  _Requirements: 2.2_
- [ ] 2.4 Configure JWT strategy with custom callbacks
  _Requirements: 2.3, 2.8, 2.9_
- [ ] 2.5 Create API route handler (src/app/api/auth/[...nextauth]/route.ts)
  _Requirements: 2.6_
- [ ] 2.6 Create AuthProvider component and add to root layout
  _Requirements: 2.7_
- [ ] 2.7 Configure session pages (signIn, error)
  _Requirements: 2.10_
- [ ] 2.8 Set up environment variables (NEXTAUTH_SECRET, NEXTAUTH_URL)
  _Requirements: 2.11, 2.12_

## 3. Registration Page & Flow
- [ ] 3.1 Create /register page structure
  _Requirements: 3.1_
- [ ] 3.2 Build account type selection screen (PLAYER/PARENT cards)
  _Requirements: 3.1, 3.2_
- [ ] 3.3 Create registration form with validation (Zod schema)
  _Requirements: 3.3, 3.4, 3.5, 12.1-12.10_
- [ ] 3.4 Implement email validation and uniqueness check
  _Requirements: 3.6, 3.7_
- [ ] 3.5 Implement password validation (8+ chars, uppercase, number)
  _Requirements: 3.8, 3.9, 3.10_
- [ ] 3.6 Add terms & conditions checkbox
  _Requirements: 3.11_
- [ ] 3.7 Create server action for registration (password hashing with bcrypt)
  _Requirements: 3.12, 3.13, 9.1, 9.2_
- [ ] 3.8 Implement auto-login after successful registration
  _Requirements: 3.14, 3.15_
- [ ] 3.9 Add inline error validation and submission prevention
  _Requirements: 3.16, 3.17_

## 4. Login Page & Flow
- [ ] 4.1 Create /login page with form
  _Requirements: 4.1_
- [ ] 4.2 Implement login form with email and password fields
  _Requirements: 4.1_
- [ ] 4.3 Add "Forgot Password" link (placeholder)
  _Requirements: 4.2_
- [ ] 4.4 Add "Register Now" link to /register
  _Requirements: 4.3_
- [ ] 4.5 Implement signIn() function with Credentials provider
  _Requirements: 4.4_
- [ ] 4.6 Add redirect logic based on accountType (PLAYER → /dashboard/player, PARENT → /dashboard/parent)
  _Requirements: 4.5, 4.6_
- [ ] 4.7 Display generic error message for invalid credentials
  _Requirements: 4.7, 4.8, 4.9_
- [ ] 4.8 Add loading state during authentication
  _Requirements: 4.10, 4.11_

## 5. Middleware & Route Protection
- [ ] 5.1 Create middleware.ts with session check
  _Requirements: 7.1, 7.7_
- [ ] 5.2 Protect /dashboard/player and /dashboard/parent routes
  _Requirements: 7.2_
- [ ] 5.3 Redirect unauthenticated users to /login
  _Requirements: 7.3_
- [ ] 5.4 Implement role-based redirect (PLAYER ↔ PARENT)
  _Requirements: 7.4, 7.5_
- [ ] 5.5 Define public routes (/, /login, /register, etc.)
  _Requirements: 7.6_
- [ ] 5.6 Add JWT token validation on server-side
  _Requirements: 7.7, 7.8, 7.9, 7.10_

## 6. Player Dashboard - Layout & Sidebar
- [ ] 6.1 Create /dashboard/player/page.tsx
  _Requirements: 5.1_
- [ ] 6.2 Create player dashboard layout with sidebar (RTL)
  _Requirements: 5.1, 5.2_
- [ ] 6.3 Build DashboardSidebar component with avatar, name, account type
  _Requirements: 5.2_
- [ ] 6.4 Add navigation links (Profile, Training Program, Subscription, Settings, Logout)
  _Requirements: 5.2_
- [ ] 6.5 Implement active link styling and hover states
  _Requirements: 5.2, 8.4_
- [ ] 6.6 Create tabs system for dashboard content
  _Requirements: 5.3_

## 7. Player Dashboard - Profile Tab
- [ ] 7.1 Create ProfileTab component for player
  _Requirements: 5.4_
- [ ] 7.2 Fetch current user data from database
  _Requirements: 5.4_
- [ ] 7.3 Display editable fields (fullName, phone, position, age)
  _Requirements: 5.4_
- [ ] 7.4 Display readonly fields (email, physicalLevel)
  _Requirements: 5.4, 5.6_
- [ ] 7.5 Create API route/server action for profile update
  _Requirements: 5.5_
- [ ] 7.6 Implement save changes functionality with validation
  _Requirements: 5.5, 12.1-12.10_

## 8. Player Dashboard - Training Program Tab
- [ ] 8.1 Create TrainingTab component
  _Requirements: 5.6_
- [ ] 8.2 Fetch TrainingProgram data from database
  _Requirements: 5.6_
- [ ] 8.3 Display program title and description
  _Requirements: 5.6_
- [ ] 8.4 Add "Download PDF" button (conditional on fileUrl)
  _Requirements: 5.6_
- [ ] 8.5 Add "Watch Video" button or YouTube embed (conditional on videoUrl)
  _Requirements: 5.6_
- [ ] 8.6 Display "No program uploaded" message when no TrainingProgram exists
  _Requirements: 5.7_

## 9. Player Dashboard - Subscription Tab
- [ ] 9.1 Create SubscriptionTab component
  _Requirements: 5.8_
- [ ] 9.2 Display subscription end date (subscriptionEnd)
  _Requirements: 5.8_
- [ ] 9.3 Calculate and display days remaining
  _Requirements: 5.8_
- [ ] 9.4 Create progress bar showing time remaining
  _Requirements: 5.8_
- [ ] 9.5 Add warning if < 7 days remaining (red alert)
  _Requirements: 5.9_
- [ ] 9.6 Display "Subscription expired" if end date is in the past
  _Requirements: 5.10_
- [ ] 9.7 Integrate external API for sessions remaining (placeholder)
  _Requirements: 5.8, 10.1-10.7_

## 10. Player Dashboard - Settings Tab
- [ ] 10.1 Create SettingsTab component
  _Requirements: 5.11_
- [ ] 10.2 Build change password form (old password + new + confirm)
  _Requirements: 5.11_
- [ ] 10.3 Implement server action to verify old password
  _Requirements: 5.12, 5.13_
- [ ] 10.4 Implement password update with bcrypt hashing
  _Requirements: 5.14, 9.2_
- [ ] 10.5 Add delete account button with confirmation modal
  _Requirements: 5.11, 5.15_
- [ ] 10.6 Implement account deletion (cascade delete User, PlayerProfile, TrainingProgram)
  _Requirements: 5.16_
- [ ] 10.7 Sign out and redirect to home after account deletion
  _Requirements: 5.17_

## 11. Parent Dashboard - Layout & Profile
- [ ] 11.1 Create /dashboard/parent/page.tsx
  _Requirements: 6.1_
- [ ] 11.2 Create parent dashboard layout with sidebar
  _Requirements: 6.1, 6.2_
- [ ] 11.3 Create ProfileTab component for parent
  _Requirements: 6.4_
- [ ] 11.4 Display editable fields (fullName, phone)
  _Requirements: 6.4_
- [ ] 11.5 Display readonly field (email)
  _Requirements: 6.4_
- [ ] 11.6 Create API route/server action for parent profile update
  _Requirements: 6.5_

## 12. Parent Dashboard - Children Tab
- [ ] 12.1 Create ChildrenTab component
  _Requirements: 6.3, 6.6_
- [ ] 12.2 Fetch all PlayerProfile records where parentId = current parent's id
  _Requirements: 6.6_
- [ ] 12.3 Display list of children with name, position, physicalLevel, subscriptionEnd
  _Requirements: 6.7_
- [ ] 12.4 Add "View Details" button for each child
  _Requirements: 6.7, 6.8_
- [ ] 12.5 Create child detail modal/page (readonly view)
  _Requirements: 6.8_
- [ ] 12.6 Display "No children linked" message when no children exist
  _Requirements: 6.9_

## 13. Parent Dashboard - Settings
- [ ] 13.1 Create SettingsTab component for parent
  _Requirements: 6.13_
- [ ] 13.2 Implement change password functionality (same as player)
  _Requirements: 6.13_
- [ ] 13.3 Implement delete account button with confirmation
  _Requirements: 6.13_
- [ ] 13.4 Set children's parentId to null when parent deletes account (not cascade delete children)
  _Requirements: 6.14_

## 14. UI/UX Implementation
- [ ] 14.1 Configure Tailwind CSS with custom colors (#2d8a4e, #c9c5b2, #ff4444)
  _Requirements: 8.1_
- [ ] 14.2 Add Shubbak font to project
  _Requirements: 8.1_
- [ ] 14.3 Configure RTL support in Tailwind
  _Requirements: 8.2, 8.3_
- [ ] 14.4 Create reusable Button component with variants
  _Requirements: 8.8_
- [ ] 14.5 Create reusable Input component with focus/error states
  _Requirements: 8.6, 8.7_
- [ ] 14.6 Create reusable Card component
  _Requirements: 8.5_
- [ ] 14.7 Implement sidebar styling (white bg, border, active/hover states)
  _Requirements: 8.4_
- [ ] 14.8 Add loading states to all forms and buttons
  _Requirements: 8.12_
- [ ] 14.9 Add toast notifications for success/error messages
  _Requirements: 8.13_
- [ ] 14.10 Add smooth transitions (max 300ms)
  _Requirements: 8.14_

## 15. Responsive Design
- [ ] 15.1 Make sidebar responsive (hamburger menu on mobile)
  _Requirements: 8.9, 8.10_
- [ ] 15.2 Test and adjust layouts for desktop (1920px+)
  _Requirements: 8.9_
- [ ] 15.3 Test and adjust layouts for laptop (1024px - 1919px)
  _Requirements: 8.9_
- [ ] 15.4 Test and adjust layouts for tablet (768px - 1023px)
  _Requirements: 8.9_
- [ ] 15.5 Test and adjust layouts for mobile (320px - 767px)
  _Requirements: 8.9_
- [ ] 15.6 Ensure all forms are mobile-friendly
  _Requirements: 8.9_

## 16. Security Implementation
- [ ] 16.1 Verify bcrypt salt rounds >= 10
  _Requirements: 9.2_
- [ ] 16.2 Verify no localStorage/sessionStorage for tokens
  _Requirements: 9.3_
- [ ] 16.3 Configure httpOnly cookies
  _Requirements: 9.4_
- [ ] 16.4 Add secure flag to cookies in production
  _Requirements: 9.5_
- [ ] 16.5 Add sameSite flag to cookies
  _Requirements: 9.6_
- [ ] 16.6 Verify server-side JWT validation on all protected routes
  _Requirements: 9.7_
- [ ] 16.7 Set up environment variables securely
  _Requirements: 9.8_
- [ ] 16.8 Ensure error messages don't leak sensitive info
  _Requirements: 9.9_
- [ ] 16.9 Verify HTTPS configuration for production
  _Requirements: 9.10_
- [ ] 16.10 Implement server-side input validation on all forms
  _Requirements: 9.12_

## 17. Error Handling & Validation
- [ ] 17.1 Create Zod schemas for all forms
  _Requirements: 12.1-12.10_
- [ ] 17.2 Implement inline validation with error messages
  _Requirements: 3.16, 8.7, 13.1-13.10_
- [ ] 17.3 Create custom 404 page
  _Requirements: 13.8_
- [ ] 17.4 Create custom 500 error page
  _Requirements: 13.9_
- [ ] 17.5 Add React Error Boundary
  _Requirements: 13.7_
- [ ] 17.6 Add try-catch blocks in all server actions
  _Requirements: 13.6_
- [ ] 17.7 Test all error scenarios (invalid login, duplicate email, etc.)
  _Requirements: 13.1-13.10_

## 18. External API Integration
- [ ] 18.1 Create utility function to fetch training sessions from external API
  _Requirements: 10.1_
- [ ] 18.2 Add loading state while fetching from external API
  _Requirements: 10.2_
- [ ] 18.3 Handle API failure gracefully (show "غير متوفر حالياً")
  _Requirements: 10.3_
- [ ] 18.4 Add EXTERNAL_API_ENDPOINT to environment variables
  _Requirements: 10.4_
- [ ] 18.5 Implement try-catch for external API calls
  _Requirements: 10.5_
- [ ] 18.6 Pass playerId to external API
  _Requirements: 10.6_
- [ ] 18.7 Add placeholder text if API not ready ("سيتم التحديث قريباً")
  _Requirements: 10.7_

## 19. Session Management
- [ ] 19.1 Configure JWT expiration to 7 days
  _Requirements: 11.1_
- [ ] 19.2 Implement logout functionality (clear cookies)
  _Requirements: 11.2_
- [ ] 19.3 Redirect to / after logout
  _Requirements: 11.3_
- [ ] 19.4 Handle expired token (force re-login)
  _Requirements: 11.4_
- [ ] 19.5 Verify server-side session check on navigation
  _Requirements: 11.5_
- [ ] 19.6 Update User.updatedAt on each login
  _Requirements: 11.6_

## 20. Accessibility Implementation
- [ ] 20.1 Use semantic HTML (header, nav, main, aside, footer)
  _Requirements: 15.1_
- [ ] 20.2 Add alt text to all images
  _Requirements: 15.2_
- [ ] 20.3 Implement proper heading hierarchy
  _Requirements: 15.3_
- [ ] 20.4 Add visible focus indicators to all interactive elements
  _Requirements: 15.4_
- [ ] 20.5 Add aria-labels to icon buttons
  _Requirements: 15.5_
- [ ] 20.6 Test keyboard navigation (tab, enter, escape)
  _Requirements: 15.6_
- [ ] 20.7 Verify 4.5:1 contrast ratio for all text
  _Requirements: 15.7_
- [ ] 20.8 Ensure error messages are screen-reader friendly
  _Requirements: 15.8_
- [ ] 20.9 Link form labels with htmlFor
  _Requirements: 15.9_
- [ ] 20.10 Add skip navigation link
  _Requirements: 15.10_

## 21. Performance Optimization
- [ ] 21.1 Use Server Components for static content
  _Requirements: 14.1_
- [ ] 21.2 Implement dynamic imports for heavy components
  _Requirements: 14.2_
- [ ] 21.3 Optimize Prisma queries (select specific fields)
  _Requirements: 14.3_
- [ ] 21.4 Verify JWT session strategy (no DB lookups per request)
  _Requirements: 14.4_
- [ ] 21.5 Enable Tailwind JIT mode
  _Requirements: 14.5_
- [ ] 21.6 Use Next.js Image component for all images
  _Requirements: 14.7_
- [ ] 21.7 Use WebP format for images where possible
  _Requirements: 14.6_

## 22. Testing & Quality Assurance
- [ ] 22.1 Test registration flow as PLAYER
  _Requirements: 3.1-3.17_
- [ ] 22.2 Test registration flow as PARENT
  _Requirements: 3.1-3.17_
- [ ] 22.3 Test login with valid credentials
  _Requirements: 4.1-4.11_
- [ ] 22.4 Test login with invalid credentials
  _Requirements: 4.7-4.9_
- [ ] 22.5 Test player dashboard access and all tabs
  _Requirements: 5.1-5.17_
- [ ] 22.6 Test parent dashboard access and all tabs
  _Requirements: 6.1-6.14_
- [ ] 22.7 Test protected route redirects (unauthenticated)
  _Requirements: 7.3_
- [ ] 22.8 Test role-based redirects (PLAYER → PARENT dashboard)
  _Requirements: 7.4, 7.5_
- [ ] 22.9 Test profile edit and save
  _Requirements: 5.5, 6.5_
- [ ] 22.10 Test password change
  _Requirements: 5.12-5.14_
- [ ] 22.11 Test account deletion
  _Requirements: 5.15-5.17, 6.14_
- [ ] 22.12 Test logout functionality
  _Requirements: 11.2, 11.3_
- [ ] 22.13 Verify no plain text passwords in database
  _Requirements: 9.1, 9.2_
- [ ] 22.14 Verify no tokens in localStorage/sessionStorage
  _Requirements: 9.3_
- [ ] 22.15 Test RTL layout
  _Requirements: 8.2_
- [ ] 22.16 Test responsive design on all breakpoints
  _Requirements: 8.9_
- [ ] 22.17 Test keyboard navigation
  _Requirements: 15.6_
- [ ] 22.18 Test with screen reader
  _Requirements: 15.1-15.10_

## 23. Documentation & Deployment Prep
- [ ] 23.1 Create .env.example with all required variables
  _Requirements: 9.8_
- [ ] 23.2 Write README with setup instructions
- [ ] 23.3 Document database schema and relationships
  _Requirements: 1.1-1.7_
- [ ] 23.4 Document API routes
- [ ] 23.5 Prepare deployment checklist
- [ ] 23.6 Verify all environment variables are set
- [ ] 23.7 Test production build locally
  _Requirements: 14.8_

## Task Dependency Graph

```json
{
  "waves": [
    {
      "id": 0,
      "tasks": ["1.1", "1.2", "1.3", "14.1", "14.2"]
    },
    {
      "id": 1,
      "tasks": ["1.4", "1.5", "1.6", "2.1", "2.8"]
    },
    {
      "id": 2,
      "tasks": ["2.2", "2.3", "2.4", "2.5", "2.6", "2.7"]
    },
    {
      "id": 3,
      "tasks": ["3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "4.1", "4.2", "4.3", "4.4", "14.3", "14.4", "14.5", "14.6", "14.7"]
    },
    {
      "id": 4,
      "tasks": ["3.7", "3.8", "3.9", "4.5", "4.6", "4.7", "4.8", "17.1"]
    },
    {
      "id": 5,
      "tasks": ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6"]
    },
    {
      "id": 6,
      "tasks": ["6.1", "6.2", "6.3", "6.4", "6.5", "6.6", "11.1", "11.2"]
    },
    {
      "id": 7,
      "tasks": ["7.1", "7.2", "7.3", "7.4", "7.5", "7.6", "11.3", "11.4", "11.5"]
    },
    {
      "id": 8,
      "tasks": ["8.1", "8.2", "8.3", "8.4", "8.5", "8.6", "9.1", "9.2", "9.3", "9.4", "9.5", "9.6", "12.1", "12.2", "12.3", "12.4", "12.5", "12.6", "11.6"]
    },
    {
      "id": 9,
      "tasks": ["10.1", "10.2", "10.3", "10.4", "10.5", "10.6", "10.7", "13.1", "13.2", "13.3", "13.4", "9.7"]
    },
    {
      "id": 10,
      "tasks": ["14.8", "14.9", "14.10", "15.1", "15.2", "15.3", "15.4", "15.5", "15.6"]
    },
    {
      "id": 11,
      "tasks": ["16.1", "16.2", "16.3", "16.4", "16.5", "16.6", "16.7", "16.8", "16.9", "16.10"]
    },
    {
      "id": 12,
      "tasks": ["17.2", "17.3", "17.4", "17.5", "17.6", "17.7"]
    },
    {
      "id": 13,
      "tasks": ["18.1", "18.2", "18.3", "18.4", "18.5", "18.6", "18.7"]
    },
    {
      "id": 14,
      "tasks": ["19.1", "19.2", "19.3", "19.4", "19.5", "19.6"]
    },
    {
      "id": 15,
      "tasks": ["20.1", "20.2", "20.3", "20.4", "20.5", "20.6", "20.7", "20.8", "20.9", "20.10"]
    },
    {
      "id": 16,
      "tasks": ["21.1", "21.2", "21.3", "21.4", "21.5", "21.6", "21.7"]
    },
    {
      "id": 17,
      "tasks": ["22.1", "22.2", "22.3", "22.4", "22.5", "22.6", "22.7", "22.8", "22.9", "22.10", "22.11", "22.12", "22.13", "22.14", "22.15", "22.16", "22.17", "22.18"]
    },
    {
      "id": 18,
      "tasks": ["23.1", "23.2", "23.3", "23.4", "23.5", "23.6", "23.7"]
    }
  ]
}
```
