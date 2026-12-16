# 🔗 روابط الوصول المباشرة

## 🎯 تسجيل الدخول
```
http://localhost:3000/login
```

**معلومات الدخول للمدير:**
- Email: `admin@mda.com`
- Password: `admin123`

---

## 🎛️ لوحة التحكم الإدارية (Admin Dashboard)
```
http://localhost:3000/admin
```

**التبويبات:**
1. http://localhost:3000/admin#overview - نظرة عامة
2. http://localhost:3000/admin#content - المحتوى
3. http://localhost:3000/admin#design - التصميم
4. http://localhost:3000/admin#programs - البرامج
5. http://localhost:3000/admin#news - الأخبار
6. http://localhost:3000/admin#team - الفريق
7. http://localhost:3000/admin#payments - المدفوعات
8. http://localhost:3000/admin#media - الوسائط
9. http://localhost:3000/admin#users - المستخدمين

---

## 👤 حساب اللاعب (Player Profile)
```
http://localhost:3000/profile/player
```

**التبويبات:**
1. http://localhost:3000/profile/player#profile - الملف الشخصي
2. http://localhost:3000/profile/player#training - البرنامج التدريبي
3. http://localhost:3000/profile/player#subscription - الاشتراك
4. http://localhost:3000/profile/player#settings - الإعدادات

---

## 👨‍👩‍👦 حساب ولي الأمر (Parent Profile)
```
http://localhost:3000/profile/parent
```

**التبويبات:**
1. http://localhost:3000/profile/parent#profile - الملف الشخصي
2. http://localhost:3000/profile/parent#children - أبنائي
3. http://localhost:3000/profile/parent#settings - الإعدادات

---

## 📋 ملخص التغييرات

### ❌ القديم (تم إزالته)
- `/dashboard/player` → حُذف
- `/dashboard/parent` → حُذف

### ✅ الجديد
- `/profile/player` → حساب اللاعب
- `/profile/parent` → حساب ولي الأمر
- `/admin` → لوحة التحكم الإدارية (بدون تغيير)

---

## 🚀 للبدء

1. تأكد أن السيرفر شغال:
   ```bash
   npm run dev
   ```

2. افتح المتصفح:
   ```
   http://localhost:3000
   ```

3. سجل دخول بحساب Admin:
   ```
   http://localhost:3000/login
   Email: admin@mda.com
   Password: admin123
   ```

4. سيتم توجيهك تلقائياً لـ:
   ```
   http://localhost:3000/admin
   ```

---

**✅ كل شيء جاهز!**
