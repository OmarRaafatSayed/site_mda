# ⚽ MDA Football Club - نظام إدارة الحسابات

نظام مصادقة متكامل (Authentication System) لنادي MDA لكرة القدم مع لوحات تحكم منفصلة للاعبين وأولياء الأمور.

<div dir="rtl">

## 🎯 نظرة عامة

نظام شامل يتيح للاعبين وأولياء الأمور:
- **للاعبين**: إدارة الملف الشخصي، متابعة البرامج التدريبية، الاشتراكات، والإعدادات
- **لأولياء الأمور**: إدارة الملف الشخصي، متابعة الأبناء اللاعبين، والإعدادات

</div>

---

## ✨ الميزات الرئيسية

### 🔐 نظام المصادقة
- تسجيل حساب جديد (لاعب / ولي أمر)
- تسجيل دخول آمن مع JWT sessions
- حماية الصفحات حسب نوع الحساب (Role-based access)
- تشفير كلمات المرور (bcrypt 12 rounds)
- Sessions في httpOnly cookies فقط (لا localStorage)

### 👤 لوحة اللاعب (Player Dashboard)
- **الملف الشخصي**: عرض وتعديل البيانات (الاسم، الهاتف، المركز، العمر)
- **البرنامج التدريبي**: عرض التدريبات، تحميل PDF، مشاهدة فيديو YouTube
- **الاشتراك**: متابعة حالة الاشتراك، الأيام المتبقية، الجلسات المتبقية
- **الإعدادات**: تغيير كلمة المرور، حذف الحساب

### 👨‍👩‍👦 لوحة ولي الأمر (Parent Dashboard)
- **الملف الشخصي**: عرض وتعديل البيانات
- **الأبناء**: قائمة الأبناء اللاعبين مع تفاصيل كل لاعب
- **الإعدادات**: تغيير كلمة المرور، حذف الحساب (الأبناء لا يُحذفون)

### 🎨 واجهة المستخدم
- تصميم عربي كامل (RTL)
- خط Shubbak
- نظام ألوان موحد:
  - أخضر: `#2d8a4e`
  - بيج: `#c9c5b2`
  - أحمر: `#ff4444`
- Responsive على جميع الأجهزة (Desktop, Tablet, Mobile)

---

## 🛠️ التقنيات المستخدمة

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 16.4.6 | App Router, React 19, TypeScript |
| **Auth.js** | v5 (beta.32) | Authentication (JWT sessions) |
| **Prisma** | 5.22.0 | ORM + Database migrations |
| **PostgreSQL** | - | Database |
| **bcryptjs** | 3.0.3 | Password hashing (12 rounds) |
| **Zod** | 4.6.7 | Schema validation |
| **Tailwind CSS** | v4 | Styling |
| **TypeScript** | 5 | Type safety (strict mode) |

---

## 🚀 البدء السريع (5 دقائق)

### 1. تثبيت التبعيات

```bash
npm install
```

### 2. إعداد قاعدة البيانات

```bash
# أنشئ قاعدة بيانات PostgreSQL
createdb mda_football

# أو باستخدام psql:
psql -U postgres -c "CREATE DATABASE mda_football;"
```

### 3. تكوين المتغيرات البيئية

افتح `.env.local` وعدّل القيم:

```env
# قاعدة البيانات
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/mda_football?schema=public"

# Auth.js (للتطوير المحلي)
NEXTAUTH_URL="http://localhost:3000"

# أنشئ secret عشوائي:
# Windows: -join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | % {[char]$_})
# Linux/Mac: openssl rand -base64 32
NEXTAUTH_SECRET="YOUR_GENERATED_SECRET_HERE"

# External API (للجلسات التدريبية)
EXTERNAL_API_ENDPOINT="https://api.example.com"
```

### 4. تشغيل Migrations

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5. تشغيل المشروع

```bash
npm run dev
```

افتح المتصفح على: **http://localhost:3000**

---

## 📚 التوثيق

<div dir="rtl">

| ملف | الوصف |
|-----|-------|
| **[SETUP.md](./SETUP.md)** | دليل الإعداد السريع مع أمثلة SQL لإدخال بيانات تجريبية |
| **[TESTING.md](./TESTING.md)** | دليل اختبار شامل (22 فئة، 100+ حالة اختبار) |
| **[DEPLOYMENT.md](./DEPLOYMENT.md)** | دليل النشر على Vercel خطوة بخطوة |
| **[PROJECT_STATUS.md](./PROJECT_STATUS.md)** | حالة المشروع، الميزات المكتملة، والخطوات التالية |

</div>

---

## 🧪 الاختبار

### بيانات تجريبية

استخدم Prisma Studio لإدخال البيانات بصريًا:

```bash
npx prisma studio
```

أو راجع `SETUP.md` لأمثلة SQL جاهزة.

### قائمة الاختبار السريعة

- [ ] تسجيل لاعب جديد
- [ ] تسجيل ولي أمر جديد
- [ ] تسجيل الدخول والتوجيه التلقائي
- [ ] لوحة اللاعب (4 تبويبات)
- [ ] لوحة ولي الأمر (3 تبويبات)
- [ ] تعديل الملف الشخصي
- [ ] تغيير كلمة المرور
- [ ] حذف الحساب
- [ ] Responsive على الموبايل

**الدليل الكامل**: راجع `TESTING.md`

---

## 🏗️ بنية المشروع

```
src/
├── app/
│   ├── api/                      # API Routes
│   │   ├── auth/[...nextauth]/   # Auth handlers
│   │   ├── profile/              # User profile
│   │   ├── training-program/     # Training programs
│   │   ├── subscription/         # Subscriptions
│   │   └── parent/children/      # Parent's children
│   ├── dashboard/
│   │   ├── player/               # Player dashboard (4 tabs)
│   │   └── parent/               # Parent dashboard (3 tabs)
│   ├── register/                 # Registration (2 steps)
│   ├── login/                    # Login
│   └── ...
├── components/
│   ├── ui/                       # Reusable UI (Button, Input, Card)
│   ├── DashboardSidebar.tsx      # Shared sidebar
│   └── ...
├── lib/
│   ├── auth.ts                   # Auth.js config
│   ├── prisma.ts                 # Prisma client
│   ├── validations.ts            # Zod schemas
│   └── external-api.ts           # External API integration
└── middleware.ts                 # Route protection

prisma/
└── schema.prisma                 # Database schema (4 models)
```

---

## 🔒 الأمان

### مطبق بالفعل ✅
- ✅ bcrypt 12 rounds للتشفير
- ✅ JWT sessions في httpOnly cookies فقط
- ✅ **لا localStorage أو sessionStorage للـ tokens**
- ✅ التحقق من الصلاحيات على الـ server في كل صفحة
- ✅ Prisma parameterized queries (حماية من SQL injection)
- ✅ رسائل خطأ عامة (لا تكشف معلومات حساسة)
- ✅ Production cookies: `secure: true`, `sameSite: 'lax'`
- ✅ CSRF protection (built-in في Auth.js)

### قبل الإطلاق
- [ ] مراجعة جميع Environment Variables
- [ ] تحديث `NEXTAUTH_SECRET` للإنتاج (مختلف عن التطوير)
- [ ] استخدام `DATABASE_URL` مع SSL: `?sslmode=require`
- [ ] تفعيل Database backups تلقائية
- [ ] إعداد Rate limiting (optional: Upstash/Vercel)

---

## 📦 Scripts

```bash
# التطوير
npm run dev              # Start dev server (port 3000)
npm run build            # Production build
npm run start            # Start production server
npm run lint             # ESLint check
npm run typecheck        # TypeScript check
npm run check            # Lint + Typecheck + Build

# قاعدة البيانات
npx prisma studio        # Prisma Studio (GUI)
npx prisma migrate dev   # Create migration
npx prisma generate      # Generate Prisma Client
npx prisma db push       # Push schema (no migration)
npx prisma migrate deploy # Deploy migrations (production)
```

---

## 🌐 النشر (Deployment)

### Vercel (موصى به)

```bash
# تثبيت Vercel CLI
npm i -g vercel

# تسجيل الدخول
vercel login

# ربط المشروع
vercel link

# إضافة Environment Variables
vercel env add DATABASE_URL
vercel env add NEXTAUTH_URL
vercel env add NEXTAUTH_SECRET

# النشر
vercel --prod
```

**الدليل الكامل**: راجع `DEPLOYMENT.md`

---

## 🎯 الحالة الحالية

**الإصدار**: v1.0.0-rc (Release Candidate)  
**الحالة**: 🟢 **جاهز للاختبار والإطلاق**

### مكتمل ✅
- نظام المصادقة (100%)
- لوحة اللاعب (100%)
- لوحة ولي الأمر (100%)
- الأمان (100%)
- إمكانية الوصول (95%)
- معالجة الأخطاء (100%)
- التوثيق (100%)

### متبقي ⏳
- الاختبار اليدوي (من المستخدم)
- النشر على الإنتاج (من المستخدم)

**التفاصيل الكاملة**: راجع `PROJECT_STATUS.md`

---

## 🔮 الميزات المستقبلية

<div dir="rtl">

هذه الميزات خارج النطاق الحالي ولكن يمكن إضافتها لاحقًا:

- **قصيرة المدى** (1-2 أسابيع):
  - إعادة تعيين كلمة المرور عبر البريد
  - تأكيد البريد الإلكتروني
  - رفع صورة شخصية
  - إشعارات (قرب انتهاء الاشتراك)

- **متوسطة المدى** (1-2 شهور):
  - لوحة تحكم Admin (إدارة اللاعبين، البرامج، الإحصائيات)
  - نظام دفع أونلاين
  - نظام الحضور والغياب

- **طويلة المدى** (3+ شهور):
  - تطبيق موبايل (React Native)
  - نظام الرسائل (Chat)
  - تتبع التقدم (Progress tracking)
  - AI-powered training recommendations

</div>

---

## 🆘 الحصول على مساعدة

<div dir="rtl">

**مشكلة في الإعداد؟** راجع قسم Troubleshooting في `TESTING.md`

**مشكلة في النشر؟** راجع قسم Troubleshooting في `DEPLOYMENT.md`

**أسئلة أخرى؟**
- افتح GitHub Issue
- راجع التوثيق في المجلدات المذكورة أعلاه

</div>

---

## 📄 الترخيص

MIT License - استخدم بحرية في مشاريعك الخاصة.

---

## 👥 المساهمة

Pull requests مرحب بها! للتغييرات الكبيرة، افتح Issue أولاً لمناقشة التغيير.

---

<div align="center">

**صنع بـ ❤️ لنادي MDA لكرة القدم ⚽**

[التوثيق](./SETUP.md) • [الاختبار](./TESTING.md) • [النشر](./DEPLOYMENT.md) • [الحالة](./PROJECT_STATUS.md)

</div>
