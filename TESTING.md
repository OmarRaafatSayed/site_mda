# Testing Guide - MDA Auth System

## 📋 Comprehensive Testing Checklist

### Prerequisites

Before starting testing, ensure:
- ✅ Database is running and migrated
- ✅ `.env.local` is configured
- ✅ `npm run dev` is running
- ✅ Browser DevTools open (Console + Network tabs)

---

## 🧪 Test Scenarios

### 1. Registration Flow - PLAYER

**Test 1.1: Successful Player Registration**
```
□ Visit http://localhost:3000/register
□ Click "لاعب" card
□ Fill form:
  - Aسم: أحمد محمد
  - Email: player@test.com
  - Phone: 0501234567
  - Position: مهاجم
  - Age: 20
  - Password: Test1234
  - Confirm: Test1234
  - ✓ Accept terms
□ Click "إنشاء الحساب"
□ Expected: Auto-login + redirect to /dashboard/player
□ Verify: Sidebar shows "أحمد محمد" + "لاعب" badge
```

**Test 1.2: Duplicate Email**
```
□ Try registering with player@test.com again
□ Expected: Error "البريد الإلكتروني مسجل مسبقاً"
```

**Test 1.3: Weak Password**
```
□ Try password: "test123" (no uppercase)
□ Expected: Error "كلمة المرور يجب أن تحتوي على حرف كبير"
□ Try password: "TestABC" (no number)
□ Expected: Error "كلمة المرور يجب أن تحتوي على رقم"
□ Try password: "Test12" (< 8 chars)
□ Expected: Error "8 أحرف على الأقل"
```

**Test 1.4: Password Mismatch**
```
□ Password: Test1234
□ Confirm: Test5678
□ Expected: Error "كلمة المرور غير متطابقة"
```

**Test 1.5: Terms Not Accepted**
```
□ Fill all fields but don't check terms
□ Expected: Button disabled OR error "يجب الموافقة على الشروط"
```

---

### 2. Registration Flow - PARENT

**Test 2.1: Successful Parent Registration**
```
□ Visit /register
□ Click "ولي أمر" card
□ Fill form:
  - Name: محمد أحمد (الأب)
  - Email: parent@test.com
  - Phone: 0509876543
  - Password: Parent123
  - Confirm: Parent123
  - ✓ Accept terms
□ Click "إنشاء الحساب"
□ Expected: Auto-login + redirect to /dashboard/parent
□ Verify: Sidebar shows "محمد أحمد (الأب)" + "ولي أمر" badge
```

---

### 3. Login Flow

**Test 3.1: Valid Credentials - Player**
```
□ Visit /login
□ Email: player@test.com
□ Password: Test1234
□ Click "تسجيل الدخول"
□ Expected: Redirect to /dashboard/player
□ Verify: Sidebar shows correct name
```

**Test 3.2: Valid Credentials - Parent**
```
□ Visit /login
□ Email: parent@test.com
□ Password: Parent123
□ Click "تسجيل الدخول"
□ Expected: Redirect to /dashboard/parent
```

**Test 3.3: Invalid Email**
```
□ Email: nonexistent@test.com
□ Password: anything
□ Expected: "البريد الإلكتروني أو كلمة المرور غير صحيحة"
□ Verify: Message doesn't reveal if email exists
```

**Test 3.4: Wrong Password**
```
□ Email: player@test.com
□ Password: WrongPass123
□ Expected: Same generic error message
```

**Test 3.5: Empty Fields**
```
□ Leave email or password empty
□ Expected: Browser validation OR error message
```

---

### 4. Player Dashboard

**Test 4.1: Profile Tab**
```
□ Login as player
□ Click "البروفايل" tab
□ Verify display:
  □ Name: editable ✏️
  □ Email: readonly (gray bg) 🔒
  □ Phone: editable ✏️
  □ Position: dropdown ✏️
  □ Age: number input ✏️
  □ Physical Level: readonly 🔒
□ Change name to "أحمد محمد (محدّث)"
□ Click "حفظ التغييرات"
□ Expected: Green success message
□ Refresh page → verify name persisted
```

**Test 4.2: Training Program Tab**
```
□ Click "البرنامج التدريبي" tab
□ If NO program exists:
  □ Expected: "لم يتم رفع برنامج تدريبي بعد"
□ If program EXISTS (needs manual DB insert):
  □ Verify: Title, description displayed
  □ Verify: PDF download button (if fileUrl exists)
  □ Verify: YouTube embed (if videoUrl exists)
```

**Test 4.3: Subscription Tab**
```
□ Click "الاشتراك" tab
□ If NO subscription:
  □ Expected: "لا يوجد اشتراك نشط"
□ If subscription EXISTS (needs manual DB update):
  □ Verify: End date displayed
  □ Verify: Days remaining calculated
  □ Verify: Progress bar color:
    - Green if > 14 days
    - Orange if < 7 days
    - Red if expired
  □ Verify: Warning message if < 7 days
  □ Verify: Sessions remaining (shows "سيتم التحديث" if API not ready)
```

**Test 4.4: Settings Tab**
```
□ Click "الإعدادات" tab

CHANGE PASSWORD:
□ Current: Test1234
□ New: NewPass123
□ Confirm: NewPass123
□ Click "تغيير كلمة المرور"
□ Expected: Green success message
□ Logout + Login with NewPass123
□ Expected: Login successful

WRONG CURRENT PASSWORD:
□ Current: WrongPass
□ New: NewPass456
□ Expected: Error "كلمة المرور الحالية غير صحيحة"

DELETE ACCOUNT:
□ Click "حذف الحساب نهائياً"
□ Type "احذف حسابي" in confirmation
□ Click "نعم، احذف حسابي"
□ Expected: Logout + redirect to /
□ Try login with deleted account
□ Expected: Login fails
```

---

### 5. Parent Dashboard

**Test 5.1: Profile Tab**
```
□ Login as parent
□ Click "البروفايل" tab
□ Verify: Name, Email (readonly), Phone
□ Update name + save
□ Expected: Success message
```

**Test 5.2: Children Tab**
```
□ Click "أبنائي اللاعبين" tab
□ If NO children linked:
  □ Expected: "لم يتم ربط أي لاعب"
  □ Verify: "اتصل بالإدارة" button
□ If children linked (needs manual DB update):
  □ Verify: Card for each child
  □ Verify: Name, position, age, physical level
  □ Verify: Subscription status (color coded)
  □ Click "عرض التفاصيل"
  □ Expected: Modal with full details
  □ Click X or outside → Modal closes
```

**Test 5.3: Settings Tab**
```
□ Click "الإعدادات" tab
□ Test password change (same as player)
□ Test delete account:
  □ Type "احذف حسابي"
  □ Click confirm
  □ Expected: Parent account deleted
  □ IMPORTANT: Check DB → children still exist (parentId = null)
```

---

### 6. Protected Routes & Middleware

**Test 6.1: Unauthenticated Access**
```
□ Logout completely
□ Try to visit /dashboard/player
□ Expected: Redirect to /login?callbackUrl=/dashboard/player
□ Try to visit /dashboard/parent
□ Expected: Redirect to /login
```

**Test 6.2: Role-Based Access**
```
□ Login as PLAYER
□ Manually visit /dashboard/parent
□ Expected: Redirect to /dashboard/player

□ Login as PARENT
□ Manually visit /dashboard/player
□ Expected: Redirect to /dashboard/parent
```

**Test 6.3: Public Routes**
```
□ Without login, visit:
  □ / → Accessible ✅
  □ /login → Accessible ✅
  □ /register → Accessible ✅
  □ /terms → Accessible ✅
  □ /forgot-password → Accessible ✅
```

---

### 7. Session Management

**Test 7.1: Logout**
```
□ Login as any user
□ Click "تسجيل الخروج" in sidebar
□ Expected: Redirect to /
□ Try to visit /dashboard/* → Redirect to /login
```

**Test 7.2: Session Persistence**
```
□ Login
□ Close browser completely
□ Reopen → visit /dashboard/player
□ Expected: Still logged in (session valid for 7 days)
```

**Test 7.3: Concurrent Sessions**
```
□ Login on Chrome
□ Login on Firefox with same account
□ Expected: Both sessions work (unless single-session enforced)
```

---

### 8. Error Handling

**Test 8.1: 404 Not Found**
```
□ Visit /this-page-does-not-exist
□ Expected: Custom 404 page with:
  - "404" large text
  - "الصفحة غير موجودة"
  - Links to home + login
```

**Test 8.2: Error Boundary**
```
(Needs manual code error injection for testing)
□ Expected: Error boundary catches it
□ Shows "حدث خطأ" message
□ "حاول مرة أخرى" button
```

**Test 8.3: API Errors**
```
□ Disconnect internet
□ Try to submit profile form
□ Expected: Error message shown
□ Reconnect → retry → success
```

---

### 9. Security Testing

**Test 9.1: Password Storage**
```
□ Check database directly:
  SELECT passwordHash FROM users;
□ Verify: NOT plain text (bcrypt hash format: $2b$12$...)
```

**Test 9.2: JWT Storage**
```
□ Login
□ Open DevTools → Application → Storage
□ Check localStorage: Empty ✅
□ Check sessionStorage: Empty ✅
□ Check Cookies: 
  □ __Secure-next-auth.session-token exists ✅
  □ HttpOnly flag: Yes ✅
  □ Secure flag: Yes (in production) ⚠️
  □ SameSite: Lax ✅
```

**Test 9.3: SQL Injection**
```
□ Login field: ' OR '1'='1
□ Password: anything
□ Expected: Login fails (Prisma protects)
```

**Test 9.4: XSS**
```
□ Register with name: <script>alert('XSS')</script>
□ Expected: Displays as text, not executed (React escapes)
```

---

### 10. UI/UX Testing

**Test 10.1: RTL Layout**
```
□ Check all pages:
  □ Text aligns right ✅
  □ Sidebar on right side ✅
  □ Forms layout correct ✅
  □ Icons/buttons positioned correctly ✅
```

**Test 10.2: Loading States**
```
□ Click submit buttons → Verify:
  □ Spinner appears ⏳
  □ Button disabled 🚫
  □ Text changes ("جاري...")
```

**Test 10.3: Error Messages**
```
□ Trigger validation errors
□ Verify: Red text under field (inline)
□ Verify: Clear when user types
□ Verify: Arabic language ✅
```

---

### 11. Responsive Testing

**Test 11.1: Desktop (1920px)**
```
□ Open browser at 1920x1080
□ Verify: Layout looks good
□ Verify: Sidebar fixed width
□ Verify: Content centered
```

**Test 11.2: Laptop (1024px)**
```
□ Resize to 1024px width
□ Verify: Still looks good
□ Verify: No horizontal scroll
```

**Test 11.3: Tablet (768px)**
```
□ Resize to 768px
□ Verify: Sidebar adapts OR collapses
□ Verify: Forms stack vertically
□ Verify: Buttons full width
```

**Test 11.4: Mobile (375px)**
```
□ Resize to 375px (iPhone SE)
□ Verify: Everything readable
□ Verify: Touch targets >= 44px
□ Verify: No horizontal scroll
□ Verify: Sidebar → hamburger menu (if implemented)
```

---

### 12. Accessibility Testing

**Test 12.1: Keyboard Navigation**
```
□ Use ONLY keyboard (no mouse)
□ Tab through /register form
  □ Expected: Focus visible on each field
  □ Expected: Can submit with Enter
□ Tab through /login form
□ Tab through dashboard sidebar
  □ Expected: Can navigate with Tab
  □ Expected: Enter activates links
```

**Test 12.2: Skip Navigation**
```
□ Visit any page
□ Press Tab once
□ Expected: "الانتقال إلى المحتوى الرئيسي" appears
□ Press Enter
□ Expected: Focus jumps to main content
```

**Test 12.3: Screen Reader (NVDA/JAWS)**
```
□ Enable screen reader
□ Navigate /register form
  □ Expected: Labels announced
  □ Expected: Errors announced (role="alert")
  □ Expected: Required fields indicated
□ Navigate dashboard
  □ Expected: Sidebar links announced
  □ Expected: Tabs announced
```

**Test 12.4: Color Contrast**
```
□ Use Chrome DevTools → Lighthouse
□ Run Accessibility audit
□ Expected: All text has >= 4.5:1 contrast
```

---

### 13. Performance Testing

**Test 13.1: Load Time**
```
□ Open DevTools → Network tab
□ Hard refresh (Ctrl+Shift+R)
□ Check:
  □ Total load time < 3s
  □ First Contentful Paint < 1.5s
  □ Time to Interactive < 3s
```

**Test 13.2: Lighthouse Score**
```
□ Open DevTools → Lighthouse
□ Run audit (Desktop)
□ Target scores:
  □ Performance: >= 90
  □ Accessibility: >= 95
  □ Best Practices: >= 90
  □ SEO: >= 90
```

**Test 13.3: Bundle Size**
```bash
npm run build
# Check output for bundle sizes
# Target: Initial JS < 300KB
```

---

## 🔧 Database Test Data Setup

### Create Test Player with Subscription

```sql
-- Connect to your database
psql -d mda_football

-- Find the player user ID
SELECT id, email FROM users WHERE email = 'player@test.com';

-- Update subscription (replace USER_ID)
UPDATE player_profiles 
SET 
  subscription_end = '2025-02-01',
  physical_level = 'متقدم'
WHERE user_id = 'USER_ID';

-- Add training program
INSERT INTO training_programs (id, player_id, title, description, file_url, video_url, uploaded_at, updated_at)
VALUES (
  'prog_' || gen_random_uuid(),
  (SELECT id FROM player_profiles WHERE user_id = 'USER_ID'),
  'برنامج تدريبي - يناير 2025',
  'برنامج مكثف لتطوير المهارات الهجومية والدفاعية',
  'https://example.com/training.pdf',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  NOW(),
  NOW()
);
```

### Link Child to Parent

```sql
-- Find parent profile ID
SELECT id FROM parent_profiles WHERE user_id = (
  SELECT id FROM users WHERE email = 'parent@test.com'
);

-- Link player to parent (replace PARENT_PROFILE_ID and PLAYER_PROFILE_ID)
UPDATE player_profiles 
SET parent_id = 'PARENT_PROFILE_ID'
WHERE id = 'PLAYER_PROFILE_ID';
```

---

## ✅ Sign-off Checklist

Before considering testing complete:

```
□ All 13 test categories passed
□ No console errors in browser
□ No TypeScript errors
□ Database verified (no plain passwords)
□ Security checks passed
□ Accessibility score >= 95
□ Performance score >= 90
□ Responsive on all breakpoints
□ RTL layout correct
□ Error handling works
□ Session management works
□ All screenshots captured
```

---

## 📸 Screenshots to Capture

```
□ /register - Account type selection
□ /register - Form filled (Player)
□ /register - Form filled (Parent)
□ /login - Login form
□ /dashboard/player - Profile tab
□ /dashboard/player - Training tab
□ /dashboard/player - Subscription tab
□ /dashboard/player - Settings tab
□ /dashboard/parent - Profile tab
□ /dashboard/parent - Children tab (with data)
□ /dashboard/parent - Settings tab
□ Error pages (404, 500, auth error)
□ Mobile views (375px)
```

---

## 🐛 Bug Report Template

```markdown
## Bug: [Short Description]

**Severity**: Critical / High / Medium / Low

**Steps to Reproduce**:
1. 
2. 
3. 

**Expected Behavior**:

**Actual Behavior**:

**Screenshots**:

**Environment**:
- Browser: 
- OS: 
- Screen Size: 
```

---

## ✅ Testing Complete!

Once all tests pass, the system is ready for production deployment! 🎉
