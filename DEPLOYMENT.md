# MDA Football Club - دليل النشر (Deployment Guide)

## 🎯 نظرة عامة

هذا الدليل لنشر نظام MDA Football Club على Vercel مع قاعدة بيانات PostgreSQL.

---

## 📋 قبل البدء (Prerequisites)

- [ ] حساب على [Vercel](https://vercel.com)
- [ ] حساب قاعدة بيانات PostgreSQL (خيارات):
  - [Neon](https://neon.tech) - **موصى به** (Free tier سخي، serverless)
  - [Supabase](https://supabase.com) - (Free tier جيد)
  - [Railway](https://railway.app) - (سهل الاستخدام)
  - [Render](https://render.com) - (Free tier محدود)

---

## 🗄️ الخطوة 1: إعداد قاعدة البيانات الإنتاجية

### خيار 1: Neon (موصى به)

1. اذهب إلى [console.neon.tech](https://console.neon.tech)
2. اضغط "Create Project"
3. اختر:
   - Region: قريب من المستخدمين (مثل Frankfurt لأوروبا/الشرق الأوسط)
   - Postgres Version: 16 (أحدث نسخة)
4. انسخ الـ **Connection String**:
   ```
   postgresql://user:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require
   ```

### خيار 2: Supabase

1. اذهب إلى [app.supabase.com](https://app.supabase.com)
2. "New Project"
3. اختر:
   - Region: قريب من المستخدمين
   - Database Password: (احفظها جيدًا)
4. اذهب إلى Settings → Database
5. انسخ الـ **Connection string** (Transaction mode recommended)

### خيار 3: Railway

1. اذهب إلى [railway.app](https://railway.app)
2. "New Project" → "Provision PostgreSQL"
3. اضغط على PostgreSQL service
4. اذهب إلى "Connect" tab
5. انسخ الـ **Postgres Connection URL**

---

## 🚀 الخطوة 2: النشر على Vercel

### طريقة 1: من GitHub (موصى به)

1. **رفع الكود على GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: MDA Football Club Auth System"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/mda-football.git
   git push -u origin main
   ```

2. **ربط Vercel بـ GitHub**:
   - اذهب إلى [vercel.com/new](https://vercel.com/new)
   - اختر "Import Git Repository"
   - اختر مشروعك من GitHub
   - اضغط "Import"

3. **إعداد Environment Variables**:
   
   في صفحة "Configure Project"، أضف المتغيرات التالية:

   ```env
   DATABASE_URL=postgresql://user:password@host/database?sslmode=require
   NEXTAUTH_URL=https://your-domain.vercel.app
   NEXTAUTH_SECRET=<generate-new-secret>
   EXTERNAL_API_ENDPOINT=https://your-api.com
   ```

   **⚠️ مهم**: لا تستخدم نفس `NEXTAUTH_SECRET` من التطوير!

   **توليد NEXTAUTH_SECRET جديد**:
   ```bash
   # Linux/Mac:
   openssl rand -base64 32

   # Windows PowerShell:
   -join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | ForEach-Object {[char]$_})
   ```

4. **اضغط "Deploy"**

### طريقة 2: من CLI

```bash
# تثبيت Vercel CLI
npm i -g vercel

# تسجيل الدخول
vercel login

# ربط المشروع
vercel link

# إضافة Environment Variables
vercel env add DATABASE_URL
# (الصق قيمة DATABASE_URL)

vercel env add NEXTAUTH_URL
# (اكتب: https://your-project.vercel.app)

vercel env add NEXTAUTH_SECRET
# (الصق secret جديد)

vercel env add EXTERNAL_API_ENDPOINT
# (رابط API الخارجي)

# النشر
vercel --prod
```

---

## 🔧 الخطوة 3: تشغيل Migrations على الإنتاج

بعد النشر الأول:

```bash
# طريقة 1: من Terminal محلي (موصى به)
# 1. أضف DATABASE_URL من الإنتاج في .env
echo 'DATABASE_URL="postgresql://prod-connection-string"' > .env.production

# 2. شغل migrations
DATABASE_URL=$(grep DATABASE_URL .env.production | cut -d '=' -f2-) npx prisma migrate deploy

# 3. احذف .env.production (لا تحفظه في Git!)
rm .env.production
```

**أو** استخدم Prisma Studio من المتصفح:
```bash
DATABASE_URL="your-prod-url" npx prisma studio
```

---

## ✅ الخطوة 4: التحقق من النشر

### اختبارات أساسية:

1. **افتح الموقع**: `https://your-project.vercel.app`

2. **تحقق من الصفحات**:
   - [ ] `/` - الصفحة الرئيسية تعمل
   - [ ] `/register` - صفحة التسجيل تعمل
   - [ ] `/login` - صفحة تسجيل الدخول تعمل

3. **اختبار التسجيل**:
   - [ ] سجل حساب لاعب جديد
   - [ ] تأكد من إعادة التوجيه للـ dashboard
   - [ ] تحقق من قاعدة البيانات (Prisma Studio أو Neon Console)

4. **اختبار تسجيل الدخول**:
   - [ ] تسجيل خروج
   - [ ] تسجيل دخول بنفس الحساب
   - [ ] تأكد من عمل الـ session

5. **اختبار الأمان**:
   - [ ] حاول فتح `/dashboard/player` بدون تسجيل دخول → يوجهك لـ `/login`
   - [ ] افتح Browser DevTools → Application → Cookies
   - [ ] تأكد من وجود `__Secure-next-auth.session-token`
   - [ ] تأكد من أن `HttpOnly` و `Secure` = ✅

6. **اختبار Responsive**:
   - [ ] افتح من الموبايل أو استخدم DevTools
   - [ ] تأكد من أن القوائم والنماذج تعمل

---

## 🔍 مراقبة الأخطاء (Monitoring)

### Vercel Logs

```bash
# عرض logs في الوقت الفعلي
vercel logs

# عرض logs لـ deployment معين
vercel logs --follow [deployment-url]
```

**أو** من Dashboard:
- اذهب إلى [vercel.com/dashboard](https://vercel.com/dashboard)
- اختر مشروعك → Deployments → اختر deployment → Runtime Logs

### مراقبة قاعدة البيانات

**Neon**:
- Dashboard → Monitoring → Query Performance
- تتبع Slow Queries و Connection Pooling

**Supabase**:
- Database → Logs
- API → Logs

---

## 🛡️ Security Checklist

### قبل الإطلاق النهائي:

- [ ] `NEXTAUTH_SECRET` مختلف عن التطوير ومحفوظ بأمان
- [ ] `DATABASE_URL` يستخدم SSL (`?sslmode=require`)
- [ ] لا توجد أسرار (secrets) محفوظة في Git
- [ ] `.env.local` و `.env.production` في `.gitignore`
- [ ] Cookies تستخدم `secure: true` في الإنتاج (✅ تم بالفعل)
- [ ] Prisma Client مُحدّث في الإنتاج (auto في Vercel)
- [ ] Environment Variables موجودة كلها في Vercel
- [ ] لا يوجد `console.log()` يطبع بيانات حساسة

### حماية قاعدة البيانات:

**Neon**:
- Project Settings → Security → IP Allow
- أضف IP ranges للأعضاء المصرحين فقط (optional)

**Supabase**:
- Database Settings → Connection Pooling
- استخدم Pooler URL في الإنتاج (أفضل أداء)

---

## 🚨 Troubleshooting

### مشكلة: "Database connection failed"

**الحل**:
```bash
# 1. تأكد من صحة DATABASE_URL في Vercel
vercel env ls

# 2. تحقق من Connection String
# يجب أن ينتهي بـ: ?sslmode=require

# 3. اختبر الاتصال محليًا:
DATABASE_URL="your-prod-url" npx prisma db push
```

### مشكلة: "Invalid session token"

**الحل**:
```bash
# 1. تأكد من أن NEXTAUTH_URL صحيح في Vercel
vercel env ls

# 2. يجب أن يطابق الدومين الفعلي:
NEXTAUTH_URL=https://your-exact-domain.vercel.app

# 3. امسح Cookies وجرب مرة أخرى
```

### مشكلة: "Prisma Client not found"

**الحل**:
```bash
# أضف postinstall script في package.json
"scripts": {
  "postinstall": "prisma generate"
}

# ثم redeploy:
vercel --prod
```

### مشكلة: Build فشل

**الحل**:
```bash
# 1. شغل build محليًا:
npm run build

# 2. إذا نجح محليًا لكن فشل في Vercel، تحقق من:
# - Node version في package.json engines
# - Environment Variables موجودة
# - لا يوجد import من ملفات .env.local

# 3. شاهد build logs في Vercel
```

---

## 📊 الأداء والتحسينات (Performance)

### تحسينات ما بعد الإطلاق:

1. **Connection Pooling** (للأداء الأفضل):
   
   بدلاً من:
   ```env
   DATABASE_URL=postgresql://user@host/db
   ```
   
   استخدم:
   ```env
   # Neon
   DATABASE_URL=postgresql://user@host/db?pgbouncer=true
   
   # Supabase
   DATABASE_URL=postgresql://user@pooler-host:6543/db
   ```

2. **CDN للصور**:
   - إذا كنت تستخدم صور كثيرة، فكر في Cloudinary أو Vercel Image Optimization

3. **Caching**:
   - استخدم `unstable_cache` من Next.js لتخزين البيانات:
   ```typescript
   import { unstable_cache } from 'next/cache'
   
   const getCachedProgram = unstable_cache(
     async (playerId) => { /* ... */ },
     ['training-program'],
     { revalidate: 3600 } // cache لمدة ساعة
   )
   ```

4. **Database Indexing**:
   - Indexes موجودة بالفعل في `schema.prisma`
   - راقب Slow Queries في Neon/Supabase وأضف indexes إضافية إذا لزم الأمر

---

## 🔄 التحديثات المستقبلية (Updates)

### لتحديث الكود:

```bash
# 1. عدّل الكود محليًا
git add .
git commit -m "feat: add new feature"

# 2. ارفع على GitHub
git push

# 3. Vercel سينشر تلقائيًا! (Auto-deploy from GitHub)
```

### لتحديث Schema:

```bash
# 1. عدّل prisma/schema.prisma
# 2. أنشئ migration جديد
npx prisma migrate dev --name add_new_field

# 3. ارفع على GitHub
git add .
git commit -m "db: add new field to User model"
git push

# 4. بعد النشر، شغل migration على الإنتاج:
DATABASE_URL="prod-url" npx prisma migrate deploy
```

---

## ✨ Domain مخصص (Custom Domain)

إذا أردت استخدام domain خاص (مثل `mda-football.com`):

1. اذهب إلى Vercel Project → Settings → Domains
2. اضغط "Add Domain"
3. اكتب الدومين: `mda-football.com`
4. اتبع التعليمات لإعداد DNS:
   - **A Record**: `76.76.21.21`
   - **CNAME**: `cname.vercel-dns.com`
5. بعد التفعيل، حدّث `NEXTAUTH_URL`:
   ```bash
   vercel env add NEXTAUTH_URL production
   # اكتب: https://mda-football.com
   ```

---

## 📞 الدعم والمساعدة

- **Vercel Docs**: https://vercel.com/docs
- **Neon Docs**: https://neon.tech/docs
- **Prisma Docs**: https://www.prisma.io/docs
- **Auth.js Docs**: https://authjs.dev

---

**مبروك! 🎉 مشروعك الآن online! ⚽🚀**
