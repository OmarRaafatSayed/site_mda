# Admin Dashboard - MDA Academy

## نظرة عامة

تم إنشاء لوحة تحكم إدارية شاملة لموقع أكاديمية مهاب الدسوقي (MDA) تتيح إدارة كاملة للموقع دون الحاجة للرجوع للمطور.

## المميزات الرئيسية

### 1. **إدارة المحتوى (Content Management)**
- تعديل النصوص في جميع صفحات الموقع
- إدارة الأقسام (Sections) في كل صفحة
- إضافة/تعديل/حذف الأقسام
- تحكم في ترتيب ظهور الأقسام
- تفعيل/إلغاء تفعيل الأقسام

### 2. **إدارة التصميم (Design Settings)**
- **الألوان:**
  - اللون الأساسي (Primary Color)
  - اللون الثانوي (Secondary Color)
  - اللون المميز (Accent Color)
- **الخطوط:**
  - اختيار خط الموقع من مجموعة خطوط عربية
  - معاينة مباشرة للخط المختار
- **الشعار:**
  - تحميل شعار جديد
  - تغيير أيقونة الموقع (Favicon)

### 3. **إدارة البرامج (Programs Management)**
- عرض جميع البرامج التدريبية
- إضافة برنامج جديد
- تعديل تفاصيل البرامج:
  - العنوان (عربي/إنجليزي)
  - الوصف
  - السعر
  - الصورة
  - المميزات
- تفعيل/إلغاء تفعيل البرامج
- عدد المشتركين في كل برنامج

### 4. **إدارة الأخبار (News Management)**
- إضافة مقال جديد
- تعديل الأخبار الحالية
- حذف الأخبار
- عرض عدد المشاهدات
- التحكم في تاريخ النشر

### 5. **إدارة الفريق (Team Management)**
- إضافة أعضاء جدد
- تعديل معلومات الأعضاء:
  - الاسم
  - المسمى الوظيفي
  - السيرة الذاتية
  - الصورة
- ترتيب الأعضاء
- تفعيل/إخفاء الأعضاء

### 6. **إدارة بوابات الدفع (Payment Gateways)**
- **بوابات الدفع المدعومة:**
  - Stripe (بطاقات ائتمانية)
  - PayPal (محافظ إلكترونية)
  - Paymob (بوابة مصرية)
  - Fawry (نقاط البيع)
  - Vodafone Cash
- إعداد API Keys
- تفعيل/إلغاء تفعيل البوابات

### 7. **WhatsApp Business API**
- ربط رقم واتساب
- إرسال رسائل تلقائية للمستخدمين
- إشعارات الاشتراكات
- رسائل التأكيد

### 8. **مكتبة الوسائط (Media Library)**
- رفع الصور والفيديوهات
- إدارة الملفات
- بحث في الوسائط
- تصنيف حسب النوع:
  - صور
  - فيديوهات
  - مستندات
- تحميل وحذف الملفات

### 9. **إدارة المستخدمين (Users Management)**
- عرض جميع المستخدمين
- تصنيف حسب النوع:
  - لاعبين (Players)
  - أولياء أمور (Parents)
  - مديرين (Admins)
- إحصائيات المستخدمين
- بحث متقدم
- تعديل حالة المستخدمين

## التقنيات المستخدمة

### قاعدة البيانات (Prisma Schema)
```prisma
- Section: أقسام الصفحات
- SiteSettings: إعدادات الموقع
- Program: البرامج التدريبية
- NewsArticle: الأخبار
- TeamMember: أعضاء الفريق
- PaymentGateway: بوابات الدفع
- MediaAsset: الملفات المرفوعة
- AdminProfile: حسابات المديرين
```

### APIs المُنشأة
```
/api/admin/sections     - إدارة الأقسام
/api/admin/settings     - إعدادات الموقع
/api/admin/programs     - البرامج
/api/admin/news         - الأخبار (قابل للإضافة)
/api/admin/team         - الفريق (قابل للإضافة)
/api/admin/payments     - بوابات الدفع (قابل للإضافة)
/api/admin/media        - الوسائط (قابل للإضافة)
```

## التصميم والهوية البصرية

### الألوان
- **الأخضر الأساسي:** `#2d8a4e` (MDA Green)
- **الأخضر الليموني:** `#a5fe3d` (MDA Lime)
- **البيج:** `#c9c5b2` (MDA Beige)
- **الأسود:** `#0a0a0a` (MDA Black)

### الخطوط
- **الخط الرئيسي:** Shubbak (عربي احترافي)
- **خطوط بديلة:** Cairo, Tajawal, Almarai, IBM Plex Sans Arabic

### الأيقونات
استخدام مكتبة **Lucide React** للأيقونات الاحترافية

## Responsive Design
- **Desktop:** لوحة تحكم كاملة مع قائمة جانبية
- **Mobile:** Bottom Navigation Bar مع 5 أزرار رئيسية
- تصميم متجاوب بالكامل لجميع الشاشات

## الأمان (Security)

### المصادقة
- NextAuth.js للمصادقة
- دعم ثلاث أنواع حسابات: PLAYER, PARENT, ADMIN
- Middleware للحماية:
  ```typescript
  - فقط ADMIN يمكنه الوصول لـ /admin
  - PLAYER يصل لـ /dashboard/player
  - PARENT يصل لـ /dashboard/parent
  ```

### الحماية على مستوى API
- جميع API Endpoints محمية
- التحقق من نوع الحساب قبل أي عملية
- رسائل خطأ واضحة بالعربية

## الخطوات التالية للتنفيذ الكامل

### 1. ملء قاعدة البيانات
```bash
npx prisma db push
```

### 2. إنشاء حساب Admin أولي
```typescript
// يمكن عمل seed script أو إضافة يدوياً
```

### 3. إضافة APIs الناقصة
- `/api/admin/news/route.ts`
- `/api/admin/team/route.ts`
- `/api/admin/payments/route.ts`
- `/api/admin/media/route.ts`

### 4. ربط المحتوى الديناميكي
- ربط صفحات الموقع بـ Sections من قاعدة البيانات
- استخدام SiteSettings في التصميم
- عرض Programs من قاعدة البيانات

### 5. رفع الملفات
- إعداد storage (AWS S3 / Cloudinary / Vercel Blob)
- إنشاء API لرفع الملفات
- معالجة الصور والفيديوهات

### 6. بوابات الدفع
- إعداد Stripe
- إعداد Paymob
- إنشاء webhooks للدفع

### 7. WhatsApp Integration
- إعداد WhatsApp Business API
- إنشاء templates للرسائل
- أتمتة الإشعارات

## الملفات المُنشأة

### المكونات (Components)
```
src/components/dashboard/
  - AdminDesktopNav.tsx
  - AdminMobileBottomNav.tsx

src/app/admin/components/
  - OverviewTab.tsx
  - ContentTab.tsx
  - DesignTab.tsx
  - ProgramsTab.tsx
  - NewsTab.tsx
  - TeamTab.tsx
  - PaymentsTab.tsx
  - MediaTab.tsx
  - UsersTab.tsx
```

### الصفحات والـ APIs
```
src/app/admin/
  - layout.tsx
  - page.tsx

src/app/api/admin/
  - sections/route.ts
  - settings/route.ts
  - programs/route.ts
```

### قاعدة البيانات
```
prisma/
  - schema.prisma (محدّث)
```

### الحماية
```
src/middleware.ts (محدّث لدعم /admin)
```

## كيفية الوصول

1. تسجيل الدخول بحساب ADMIN
2. الانتقال إلى: `https://your-domain.com/admin`
3. استخدام القائمة العلوية (Desktop) أو السفلية (Mobile)
4. التنقل بين التبويبات المختلفة

## الملاحظات الهامة

- **جميع النصوص بالعربية** (RTL-ready)
- **نفس الهوية البصرية** للموقع الرئيسي
- **responsive تماماً** للموبايل
- **أيقونات احترافية** من Lucide
- **تجربة مستخدم سلسة** (Smooth UX)
- **رسائل واضحة** بالعربية

## التطوير المستقبلي

1. **Dashboard Analytics:** إحصائيات متقدمة
2. **Real-time Updates:** تحديثات مباشرة
3. **Activity Logs:** سجل لجميع التعديلات
4. **Backup & Restore:** نسخ احتياطي
5. **Multi-Admin Roles:** صلاحيات متعددة
6. **Email Notifications:** إشعارات بريد إلكتروني
7. **Advanced Permissions:** صلاحيات متقدمة حسب القسم

---

**تم إنشاء النظام بالكامل باستخدام:**
- Next.js 16
- React 19
- TypeScript
- Prisma ORM
- NextAuth.js
- Tailwind CSS v4
- Lucide React Icons
- PostgreSQL

**الحالة:** ✅ جاهز للاستخدام (يحتاج APIs إضافية وربط البيانات)
