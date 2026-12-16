# Admin Dashboard - Testing Checklist

## ✅ Backend API Tests (COMPLETED)
All admin API routes are working correctly:
- ✅ `/api/admin/stats` - GET overview statistics (401 - auth protected) 
- ✅ `/api/admin/sections` - GET/POST/PATCH/DELETE sections (401 - auth protected)
- ✅ `/api/admin/settings` - GET/POST site settings (401 - auth protected)
- ✅ `/api/admin/programs` - GET/POST/PATCH/DELETE programs (401 - auth protected)

## 🔐 Authentication
**Test Credentials:**
- Email: `admin@mda.com`
- Password: `admin123`
- Account Type: ADMIN

**Steps:**
1. ✅ Open http://localhost:3000/login
2. ⬜ Login with admin credentials
3. ⬜ Verify redirect to `/admin` dashboard
4. ⬜ Verify no access without authentication

## 🎨 UI/UX Testing

### Desktop Navigation (Sidebar)
⬜ Sidebar is visible on desktop
⬜ All 9 tabs are listed and clickable
⬜ Active tab is highlighted
⬜ Logo and site name visible at top
⬜ Smooth transitions between tabs

### Mobile Navigation (Bottom Nav)
⬜ Bottom nav is visible on mobile (<768px)
⬜ Sidebar is hidden on mobile
⬜ 4 main tabs visible (Overview, Content, Programs, Users)
⬜ Active tab is highlighted
⬜ Icons are clear and appropriate

### Tab 1: Overview
⬜ Stats cards display correctly
⬜ Recent activity section visible
⬜ Quick actions work
⬜ Charts/graphs load (if implemented)

### Tab 2: Content Management
⬜ Sections list displays
⬜ "Add Section" button works
⬜ Form fields: page, sectionKey, title, content, imageUrl, order, isActive
⬜ Create section → Success message → Section appears in list
⬜ Edit section → Form pre-filled → Save updates list
⬜ Delete section → Confirmation dialog → Section removed
⬜ Toggle isActive switch works
⬜ Reorder sections (drag/drop or order field)
⬜ Filter by page dropdown works
⬜ Search sections by title/key

### Tab 3: Design Settings
⬜ Color pickers for primary/secondary/accent colors
⬜ Font family dropdown
⬜ Logo upload field
⬜ Favicon upload field
⬜ Preview changes in real-time
⬜ Save settings → Success message → Changes persist
⬜ Reset to defaults button works

### Tab 4: Programs Management
⬜ Programs list displays with cards
⬜ "Add Program" button works
⬜ Form fields: slug, titleAr, titleEn, descAr, descEn, price, imageUrl, features (array), isActive, order
⬜ Create program → Success → Appears in list
⬜ Edit program → Form pre-filled → Save updates
⬜ Delete program → Confirmation → Removed
⬜ Toggle isActive switch
⬜ Reorder programs
⬜ Upload program image
⬜ Features array editor (add/remove items)

### Tab 5: News & Magazine
⬜ News articles list displays
⬜ "Add Article" button works
⬜ Form fields: titleAr, titleEn, contentAr, contentEn, imageUrl, category (news/magazine), publishedAt, isActive
⬜ Create article → Success → Appears
⬜ Edit article → Pre-filled → Save updates
⬜ Delete article → Confirmation → Removed
⬜ Filter by category (News vs Magazine)
⬜ Toggle isActive
⬜ Rich text editor for contentAr/contentEn

### Tab 6: Team Management
⬜ Team members list with cards
⬜ "Add Member" button works
⬜ Form fields: nameAr, nameEn, titleAr, titleEn, bio, imageUrl, order, isActive
⬜ Create member → Success → Appears
⬜ Edit member → Pre-filled → Save
⬜ Delete member → Confirmation → Removed
⬜ Reorder team members
⬜ Upload member photo

### Tab 7: Payment Gateways
⬜ Payment gateways list displays
⬜ "Add Gateway" button works
⬜ Form fields: name, apiKey, secretKey, webhookUrl, isActive, config (JSON)
⬜ Create gateway → Success → Appears
⬜ Edit gateway → Pre-filled → Save
⬜ Delete gateway → Confirmation → Removed
⬜ Toggle isActive (only one active at a time?)
⬜ Test connection button works

### Tab 8: Media Library
⬜ Media assets grid displays
⬜ "Upload Media" button works
⬜ File upload (image/video/document)
⬜ File preview/thumbnail
⬜ Form fields: fileName, fileUrl, fileType, altText, category
⬜ Delete media → Confirmation → Removed
⬜ Filter by fileType (image/video/document)
⬜ Filter by category
⬜ Search by fileName
⬜ Copy URL to clipboard button

### Tab 9: Users Management
⬜ Users list displays with filters
⬜ Filter by accountType (PLAYER, PARENT, ADMIN)
⬜ Search by name/email
⬜ View user details
⬜ Edit user (name, email, phone)
⬜ Delete user → Confirmation → Removed
⬜ Change user accountType (dangerous action - confirm)
⬜ View user's subscription/training data

## 🔥 Critical Button Actions to Test

### Must Have Working Actions:
1. ⬜ **Save** buttons on all forms
2. ⬜ **Delete** buttons with confirmation dialogs
3. ⬜ **Cancel** buttons to close forms
4. ⬜ **Add New** buttons to open creation forms
5. ⬜ **Edit** buttons to open edit forms
6. ⬜ **Toggle** switches (isActive)
7. ⬜ **Upload** buttons for images/files
8. ⬜ **Search** fields with real-time filtering
9. ⬜ **Filter** dropdowns
10. ⬜ **Pagination** (if lists are long)
11. ⬜ **Logout** button

## 🚨 Error Handling
⬜ Invalid form data → Validation errors displayed
⬜ Network error → User-friendly error message
⬜ Unauthorized access → Redirect to login
⬜ 404 Not Found → Proper error page
⬜ 500 Server Error → Error message with retry

## 📱 Responsive Design
⬜ Desktop (1920px+) - Sidebar visible, 3-column grids
⬜ Laptop (1280px) - Sidebar visible, 2-column grids
⬜ Tablet (768px) - Sidebar hidden, bottom nav, 1-column grids
⬜ Mobile (375px) - Bottom nav, stacked layouts

## 🌐 RTL Support
⬜ Arabic text displays right-to-left
⬜ Layouts mirror correctly in RTL
⬜ Forms are RTL-friendly

## 🎨 Design System Compliance
⬜ Primary color: #2d8a4e (green)
⬜ Accent color: #a5fe3d (lime)
⬜ Beige color: #c9c5b2
⬜ Background: #0a0a0a (black)
⬜ Font: Shubbak throughout
⬜ Consistent spacing (Tailwind classes)
⬜ Smooth hover effects
⬜ Proper focus states for accessibility

## ⚡ Performance
⬜ Initial page load < 3s
⬜ Tab switching instant
⬜ Forms submit quickly
⬜ Lists load paginated
⬜ Images lazy-load
⬜ No console errors

## 🔒 Security
⬜ ADMIN role required for all routes
⬜ PLAYER/PARENT cannot access /admin
⬜ API keys/secrets masked in forms
⬜ CSRF protection on forms
⬜ XSS prevention on user inputs

---

## 🎯 Test Execution Plan

1. **Smoke Test (5 min):** Login → Visit each tab → Verify UI loads
2. **CRUD Test (15 min):** Test Create/Read/Update/Delete on 2-3 entities
3. **Button Test (10 min):** Click every button in dashboard
4. **Edge Cases (10 min):** Invalid inputs, empty states, long text
5. **Mobile Test (5 min):** Resize browser, test bottom nav
6. **Final Check (5 min):** Logout/login, verify data persists

**Total Testing Time: ~50 minutes**

---

## 📝 Notes
- All API routes are properly authenticated and return 401 for unauthenticated requests ✅
- Database schema includes all required models ✅
- Admin user created: admin@mda.com / admin123 ✅
- Dev server running on http://localhost:3000 ✅

**Next Step:** Manual UI testing to verify all buttons have working actions
