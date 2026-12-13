# MDA Football Club - Setup Guide

## ⚡ Quick Start (5 دقائق)

### 1. إعداد قاعدة البيانات (Database Setup)

```bash
# إنشاء قاعدة بيانات PostgreSQL جديدة
createdb mda_football

# أو باستخدام psql:
psql -U postgres
CREATE DATABASE mda_football;
\q
```

### 2. تكوين المتغيرات البيئية (Environment Variables)

افتح ملف `.env.local` وعدّل القيم التالية:

```env
# استبدل USER و PASSWORD باسم المستخدم وكلمة المرور الخاصة بـ PostgreSQL
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/mda_football?schema=public"

# احتفظ بهذا كما هو للتطوير المحلي
NEXTAUTH_URL="http://localhost:3000"

# أنشئ مفتاح سري عشوائي (Secret Key)
# Windows PowerShell:
-join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | ForEach-Object {[char]$_})

# أو Linux/Mac:
openssl rand -base64 32

# الصق النتيجة هنا:
NEXTAUTH_SECRET="YOUR_GENERATED_SECRET_HERE"

# إذا كان لديك API خارجي للجلسات التدريبية، ضع الرابط هنا
# وإلا اتركه كما هو (سيعرض placeholder)
EXTERNAL_API_ENDPOINT="https://api.example.com"
```

### 3. تشغيل الـ Migrations

```bash
# تثبيت التبعيات (إذا لم تكن مثبتة)
npm install

# إنشاء الجداول في قاعدة البيانات
npx prisma migrate dev --name init

# توليد Prisma Client
npx prisma generate
```

### 4. تشغيل المشروع

```bash
npm run dev
```

افتح المتصفح على: **http://localhost:3000**

---

## 🧪 الاختبار (Testing)

### البيانات التجريبية (Test Data)

افتح Prisma Studio لإدخال بيانات تجريبية بصريًا:

```bash
npx prisma studio
```

أو استخدم SQL مباشرة:

```bash
# افتح psql
psql -U postgres -d mda_football

# أو من PowerShell:
psql postgresql://postgres:yourpassword@localhost:5432/mda_football
```

#### إضافة اشتراك تجريبي (Subscription Type):

```sql
-- يمكنك إضافة جدول subscriptions إذا أردت (اختياري)
-- حاليًا subscriptionEnd موجود مباشرة في PlayerProfile
```

#### إنشاء حساب لاعب تجريبي:

استخدم صفحة التسجيل: **http://localhost:3000/register**

1. اختر "لاعب"
2. املأ البيانات:
   - البريد الإلكتروني: `player@test.com`
   - كلمة المرور: `Test1234`
   - الاسم الكامل: `محمد أحمد`
   - رقم الهاتف: `0123456789`

#### إنشاء حساب ولي أمر تجريبي:

1. اختر "ولي أمر"
2. املأ البيانات:
   - البريد الإلكتروني: `parent@test.com`
   - كلمة المرور: `Test1234`
   - الاسم الكامل: `أحمد محمود`
   - رقم الهاتف: `0123456789`

#### ربط لاعب بولي أمر (Link Child to Parent):

```sql
-- احصل على IDs:
SELECT u.id as user_id, u."fullName", pp.id as profile_id 
FROM users u 
JOIN player_profiles pp ON pp."userId" = u.id;

SELECT u.id as user_id, u."fullName", par.id as profile_id 
FROM users u 
JOIN parent_profiles par ON par."userId" = u.id;

-- ربط اللاعب بولي الأمر:
UPDATE player_profiles 
SET "parentId" = 'PARENT_PROFILE_ID_HERE' 
WHERE id = 'PLAYER_PROFILE_ID_HERE';
```

#### إضافة برنامج تدريبي (Training Program):

```sql
INSERT INTO training_programs (id, "playerId", title, description, "videoUrl")
VALUES (
  gen_random_uuid()::text,
  'PLAYER_PROFILE_ID_HERE',
  'برنامج التدريب الأسبوعي',
  'تدريبات مكثفة لتحسين الأداء البدني والمهارات الفنية',
  'https://www.youtube.com/embed/dQw4w9WgXcQ'
);
```

#### تفعيل اشتراك (Add Subscription):

```sql
-- إضافة اشتراك لمدة شهر من اليوم:
UPDATE player_profiles 
SET "subscriptionEnd" = NOW() + INTERVAL '30 days'
WHERE id = 'PLAYER_PROFILE_ID_HERE';

-- اشتراك منتهي (للاختبار):
UPDATE player_profiles 
SET "subscriptionEnd" = NOW() - INTERVAL '5 days'
WHERE id = 'PLAYER_PROFILE_ID_HERE';

-- اشتراك قريب الانتهاء (5 أيام متبقية):
UPDATE player_profiles 
SET "subscriptionEnd" = NOW() + INTERVAL '5 days'
WHERE id = 'PLAYER_PROFILE_ID_HERE';
```

---

## ✅ قائمة الاختبار السريعة (Quick Test Checklist)

### التسجيل (Registration):
- [ ] تسجيل لاعب جديد
- [ ] تسجيل ولي أمر جديد
- [ ] التحقق من تشفير كلمة المرور (لا تظهر في قاعدة البيانات)
- [ ] التسجيل التلقائي بعد إنشاء الحساب

### تسجيل الدخول (Login):
- [ ] تسجيل دخول لاعب
- [ ] تسجيل دخول ولي أمر
- [ ] رسالة خطأ عامة عند بيانات خاطئة
- [ ] التوجيه التلقائي حسب نوع الحساب

### لوحة اللاعب (Player Dashboard):
- [ ] عرض الملف الشخصي
- [ ] تعديل الاسم، رقم الهاتف، المركز، العمر
- [ ] عرض البرنامج التدريبي (إذا موجود)
- [ ] عرض حالة الاشتراك (نشط/منتهي/قريب الانتهاء)
- [ ] تغيير كلمة المرور
- [ ] حذف الحساب

### لوحة ولي الأمر (Parent Dashboard):
- [ ] عرض الملف الشخصي
- [ ] تعديل الاسم ورقم الهاتف
- [ ] عرض قائمة الأبناء (إذا مربوطين)
- [ ] فتح تفاصيل اللاعب في Modal
- [ ] تغيير كلمة المرور
- [ ] حذف الحساب (التحقق من أن الأبناء لا يُحذفون)

### الأمان (Security):
- [ ] لا يمكن الوصول للـ dashboards بدون تسجيل دخول
- [ ] لا يستطيع اللاعب فتح لوحة ولي الأمر
- [ ] لا يستطيع ولي الأمر فتح لوحة اللاعب
- [ ] كلمة المرور مشفرة في قاعدة البيانات
- [ ] Session محفوظ في httpOnly cookie فقط

### واجهة المستخدم (UI/UX):
- [ ] كل النصوص بالعربية
- [ ] الاتجاه من اليمين لليسار (RTL)
- [ ] خط Shubbak يعمل
- [ ] الألوان صحيحة (أخضر #2d8a4e، بيج #c9c5b2، أحمر #ff4444)
- [ ] الموقع responsive على الموبايل

### الأخطاء (Error Handling):
- [ ] صفحة 404 تظهر للصفحات غير الموجودة
- [ ] رسائل خطأ واضحة عند فشل العمليات
- [ ] Error boundary يعمل

---

## 🚀 الإطلاق للإنتاج (Production Deployment)

### قبل النشر:

1. **تعديل إعدادات الأمان في `src/lib/auth.ts`**:

```typescript
// أضف هذه السطور في cookies config:
cookies: {
  sessionToken: {
    name: `${useSecureCookies ? "__Secure-" : ""}next-auth.session-token`,
    options: {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      secure: process.env.NODE_ENV === 'production', // ✅ أضف هذا
    },
  },
},
```

2. **تحقق من المتغيرات البيئية**:
   - قاعدة بيانات إنتاجية (مثل Neon، Supabase، أو Railway)
   - `NEXTAUTH_URL` بالدومين الحقيقي
   - `NEXTAUTH_SECRET` مختلف عن التطوير

3. **نشر على Vercel**:

```bash
# ربط المشروع بـ Vercel
vercel link

# نشر
vercel --prod
```

4. **إعداد Environment Variables في Vercel**:
   - اذهب إلى Project Settings → Environment Variables
   - أضف: `DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`

---

## 📚 موارد إضافية

- **دليل الاختبار الشامل**: راجع ملف `TESTING.md`
- **مشاكل شائعة**: راجع قسم Troubleshooting في `TESTING.md`
- **Prisma Docs**: https://www.prisma.io/docs
- **Auth.js Docs**: https://authjs.dev
- **Next.js Docs**: https://nextjs.org/docs

---

## 🆘 الحصول على مساعدة

إذا واجهت مشكلة:

1. تأكد من أن PostgreSQL يعمل: `psql --version`
2. تأكد من أن `.env.local` محدث بالقيم الصحيحة
3. راجع logs في Terminal: أي أخطاء؟
4. راجع Browser Console: أي أخطاء JavaScript؟
5. راجع `TESTING.md` → Troubleshooting

---

**جاهز للبدء؟ شغّل `npm run dev` واستمتع! 🚀⚽**
