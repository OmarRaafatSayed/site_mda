# 🗺️ دليل الروابط - MDA Academy

## ✅ الهيكل الجديد (بعد التحديث)

### 🔐 **تسجيل الدخول والتسجيل**
```
http://localhost:3000/login          - تسجيل الدخول
http://localhost:3000/register       - التسجيل
http://localhost:3000/forgot-password - نسيت كلمة المرور
```

---

### 👤 **حسابات المستخدمين (Profiles)**

#### **اللاعب (Player Profile)**
```
http://localhost:3000/profile/player
```
**التبويبات:**
- `#profile` - الملف الشخصي
- `#training` - البرنامج التدريبي
- `#subscription` - الاشتراك
- `#settings` - الإعدادات

#### **ولي الأمر (Parent Profile)**
```
http://localhost:3000/profile/parent
```
**التبويبات:**
- `#profile` - الملف الشخصي
- `#children` - أبنائي
- `#settings` - الإعدادات

---

### 🎛️ **لوحة التحكم الإدارية (Admin Dashboard)**
```
http://localhost:3000/admin
```
**التبويبات:**
- `#overview` - نظرة عامة
- `#content` - المحتوى
- `#design` - التصميم
- `#programs` - البرامج
- `#news` - الأخبار
- `#team` - الفريق
- `#payments` - المدفوعات
- `#media` - الوسائط
- `#users` - المستخدمين

---

## 📊 المصطلحات

| القديم | الجديد | الوصف |
|--------|--------|-------|
| Dashboard | Profile / حسابي | للاعبين وأولياء الأمور |
| Dashboard | لوحة التحكم | للمدير فقط |
| `/dashboard/player` | `/profile/player` | صفحة اللاعب |
| `/dashboard/parent` | `/profile/parent` | صفحة ولي الأمر |
| `/admin` | `/admin` | لوحة المدير (بدون تغيير) |

---

## 🔄 Redirects التلقائية

### بعد تسجيل الدخول:
- **PLAYER** → `/profile/player`
- **PARENT** → `/profile/parent`
- **ADMIN** → `/admin`

### الحماية:
- المستخدم غير المسجل → `/login`
- PLAYER يحاول الوصول لـ parent → Redirect لـ `/profile/player`
- PARENT يحاول الوصول لـ player → Redirect لـ `/profile/parent`
- غير ADMIN يحاول `/admin` → Redirect حسب النوع

---

## 🌐 صفحات الموقع العامة

### العربية (AR)
```
http://localhost:3000/                    - الرئيسية
http://localhost:3000/story               - قصتنا
http://localhost:3000/programs            - البرامج
http://localhost:3000/team                - الفريق
http://localhost:3000/magazine            - المجلة
http://localhost:3000/contact-us          - اتصل بنا
http://localhost:3000/faq                 - الأسئلة الشائعة
```

### الإنجليزية (EN)
```
http://localhost:3000/en/                 - Home
http://localhost:3000/en/story            - Our Story
http://localhost:3000/en/contact-us       - Contact
```

### صفحات البرامج
```
http://localhost:3000/football-training         - التدريب الكروي
http://localhost:3000/personality-building      - بناء الشخصية
http://localhost:3000/rex-fc-pro-program        - برنامج REX FC PRO
http://localhost:3000/recovery                  - التعافي
http://localhost:3000/full-medical-team         - الفريق الطبي
http://localhost:3000/equipped-transportation   - النقل المجهز
```

---

## 📱 Mobile Navigation

### Profile (Player/Parent)
- **Bottom Nav:** يظهر 4 تبويبات على الموبايل
- **Desktop Nav:** قائمة علوية كاملة

### Admin Dashboard
- **Bottom Nav:** 5 تبويبات رئيسية (نظرة، محتوى، تصميم، برامج، أخبار)
- **Desktop Nav:** 9 تبويبات كاملة + scrollable

---

## 🔑 معلومات تسجيل الدخول للتجربة

### Admin
```
Email: admin@mda.com
Password: admin123
```

---

## 🎯 الفرق الواضح

### **حسابي (Profile)** 
- للمستخدمين العاديين
- واجهة بسيطة لإدارة الحساب الشخصي
- الألوان: أخضر `#2d8a4e`

### **لوحة التحكم (Dashboard/Admin)**
- للمدير فقط
- إدارة كاملة للموقع
- Gradient Avatar (أخضر إلى ليموني)
- 9 تبويبات شاملة

---

## 🚀 للبدء

```bash
# تشغيل الموقع
npm run dev

# الوصول
http://localhost:3000
```

---

**✅ تم التحديث بنجاح!**
- لا مزيد من التداخل بين Dashboard و Profile
- مسميات واضحة ومفهومة
- روابط منظمة ومنطقية
