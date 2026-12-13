# Requirements Document

## Introduction

### Purpose
تطوير نظام مصادقة ومستخدمين شامل لموقع MDA Football Club يدعم نوعين من المستخدمين: اللاعبين وأولياء الأمور. النظام يوفر التسجيل، تسجيل الدخول، إدارة الملفات الشخصية، عرض البرامج التدريبية، ومتابعة الاشتراكات مع ضمان أعلى معايير الأمان والخصوصية.

### Scope
يغطي هذا النظام:
- نظام مصادقة كامل باستخدام Auth.js v5
- صفحات التسجيل وتسجيل الدخول
- Dashboard للاعبين مع عرض البرامج التدريبية والاشتراكات
- Dashboard لأولياء الأمور لمتابعة أبنائهم
- حماية الصفحات والتوجيه حسب نوع الحساب
- تكامل مع قاعدة بيانات PostgreSQL باستخدام Prisma ORM

### Out of Scope
- لوحة تحكم الإدارة (Admin Dashboard) - سيتم تطويرها في مرحلة لاحقة
- نظام إدارة الحصص التدريبية - يتم التكامل معه عبر API خارجي
- رفع الملفات (PDF/Video) - سيتم إدارته من قبل الإدارة في مرحلة لاحقة
- استرجاع كلمة المرور عبر البريد الإلكتروني - سيتم إضافته لاحقاً

### Business Context
نادي MDA Football Club يحتاج إلى نظام رقمي لإدارة علاقته مع اللاعبين وأولياء أمورهم. النظام يهدف إلى:
- تسهيل عملية التسجيل والوصول للخدمات
- توفير واجهة شفافة لمتابعة البرامج التدريبية والاشتراكات
- تمكين أولياء الأمور من متابعة تقدم أبنائهم
- بناء قاعدة بيانات منظمة للاعبين والمشتركين

### Technical Context
- **Framework**: Next.js 16.4.6 (App Router + Turbopack)
- **Styling**: Tailwind CSS مع دعم RTL/LTR
- **Database**: PostgreSQL مع Prisma ORM
- **Authentication**: Auth.js v5 (NextAuth)
- **Password Hashing**: bcryptjs
- **UI Font**: Shubbak (Arabic font)
- **Session Strategy**: JWT-based sessions
- **Deployment**: Vercel-ready

## Glossary

### System
**النظام**: تطبيق الويب الكامل لنادي MDA Football Club.

### User
**المستخدم**: أي شخص يستخدم النظام، إما لاعب أو ولي أمر.

### Player
**اللاعب**: مستخدم مسجل كلاعب في النادي، لديه حساب شخصي للوصول إلى برنامجه التدريبي والاشتراك.

### Parent
**ولي الأمر**: مستخدم مسجل كولي أمر، يمكنه متابعة حسابات أبنائه اللاعبين.

### Authentication
**المصادقة**: عملية التحقق من هوية المستخدم باستخدام البريد الإلكتروني وكلمة المرور.

### Session
**الجلسة**: حالة تسجيل الدخول النشطة للمستخدم باستخدام JWT tokens.

### Profile
**الملف الشخصي**: بيانات المستخدم الشخصية والمهنية (للاعب: السن، مركز اللعب، المستوى البدني).

### Training Program
**البرنامج التدريبي**: محتوى تدريبي (PDF أو Video) مخصص للاعب، يتم رفعه من قبل الإدارة.

### Subscription
**الاشتراك**: الفترة الزمنية التي يكون فيها اللاعب مسجلاً ونشطاً في النادي.

### Account Type
**نوع الحساب**: تصنيف المستخدم إما PLAYER أو PARENT.

### Protected Route
**صفحة محمية**: صفحة تتطلب تسجيل دخول للوصول إليها (مثل Dashboard).

### Admin
**الإدارة**: القائمون على النادي الذين يديرون حسابات اللاعبين وأولياء الأمور (خارج نطاق هذا المشروع).

### Password Hash
**تشفير كلمة المرور**: تحويل كلمة المرور إلى نص مشفر باستخدام bcrypt قبل حفظها في قاعدة البيانات.

### Middleware
**البرمجية الوسيطة**: كود يعمل قبل معالجة الطلب لفحص الجلسة وحماية الصفحات.

## Requirements

### Requirement 1: قاعدة البيانات (Database Schema)

**User Story**: كمطور، أحتاج إلى إنشاء قاعدة بيانات منظمة تخزن معلومات المستخدمين وملفاتهم الشخصية بطريقة آمنة وقابلة للتوسع.

#### Acceptance Criteria

1.1 THE النظام SHALL يستخدم Prisma ORM للتعامل مع قاعدة بيانات PostgreSQL

1.2 THE النظام SHALL ينشئ نموذج User يحتوي على:
- id (String, cuid, primary key)
- email (String, unique, مطلوب)
- passwordHash (String, مطلوب)
- accountType (enum: PLAYER أو PARENT)
- fullName (String, مطلوب)
- phone (String, اختياري)
- createdAt (DateTime, تلقائي)
- updatedAt (DateTime, تلقائي)

1.3 THE النظام SHALL ينشئ نموذج PlayerProfile مرتبط بـ User عندما يكون accountType=PLAYER، يحتوي على:
- id (String, cuid, primary key)
- userId (String, unique, foreign key)
- position (String, اختياري) - مركز اللعب
- age (Int, اختياري)
- physicalLevel (String, اختياري) - المستوى البدني
- subscriptionEnd (DateTime, اختياري) - تاريخ انتهاء الاشتراك
- parentId (String, اختياري) - ربط بولي الأمر

1.4 THE النظام SHALL ينشئ نموذج ParentProfile مرتبط بـ User عندما يكون accountType=PARENT، يحتوي على:
- id (String, cuid, primary key)
- userId (String, unique, foreign key)
- علاقة one-to-many مع PlayerProfile (children)

1.5 THE النظام SHALL ينشئ نموذج TrainingProgram مرتبط بـ PlayerProfile، يحتوي على:
- id (String, cuid, primary key)
- playerId (String, unique, foreign key)
- title (String, مطلوب)
- description (String, اختياري)
- fileUrl (String, اختياري) - رابط PDF
- videoUrl (String, اختياري) - رابط فيديو
- uploadedAt (DateTime, تلقائي)
- updatedAt (DateTime, تلقائي)

1.6 THE النظام SHALL يدعم علاقة one-to-many بين ParentProfile وPlayerProfile لربط ولي الأمر بأكثر من لاعب

1.7 THE النظام SHALL يمنع حذف User إذا كان مرتبطاً بـ PlayerProfile أو ParentProfile دون حذف الملف الشخصي أولاً (cascading delete)

### Requirement 2: إعداد نظام المصادقة (Authentication Setup)

**User Story**: كمستخدم، أحتاج إلى نظام آمن لتسجيل الدخول والخروج مع حماية بياناتي الشخصية.

#### Acceptance Criteria

2.1 THE النظام SHALL يستخدم Auth.js v5 مع Prisma Adapter للمصادقة

2.2 THE النظام SHALL يستخدم استراتيجية Credentials Provider لتسجيل الدخول بالبريد وكلمة المرور

2.3 THE النظام SHALL يستخدم JWT strategy لتخزين الجلسات

2.4 THE النظام SHALL يحفظ كلمات المرور باستخدام bcrypt مع salt rounds لا يقل عن 10

2.5 THE النظام SHALL لا يحفظ كلمات المرور كنص واضح (plain text) أبداً في قاعدة البيانات

2.6 THE النظام SHALL ينشئ API routes في /api/auth/[...nextauth] للتعامل مع المصادقة

2.7 THE النظام SHALL يوفر AuthProvider component يتم استخدامه في root layout

2.8 WHEN المستخدم يسجل الدخول بنجاح THEN النظام SHALL يضيف userId و accountType إلى JWT token

2.9 WHEN المستخدم يسجل الدخول بنجاح THEN النظام SHALL يضيف userId و accountType إلى session object

2.10 THE النظام SHALL يوجه صفحات المصادقة إلى:
- تسجيل الدخول: /login
- التسجيل: /register
- صفحة الخطأ: /auth/error

2.11 THE النظام SHALL لا يستخدم localStorage أو sessionStorage لتخزين JWT tokens

2.12 THE النظام SHALL يحتفظ بالجلسة باستخدام httpOnly cookies آمنة

### Requirement 3: صفحة التسجيل (Registration)

**User Story**: كمستخدم جديد، أريد التسجيل في النظام بسهولة مع اختيار نوع حسابي (لاعب أو ولي أمر).

#### Acceptance Criteria

3.1 WHEN المستخدم يزور /register THEN النظام SHALL يعرض شاشة اختيار نوع الحساب مع خيارين واضحين: "لاعب" و "ولي أمر"

3.2 WHEN المستخدم يختار نوع الحساب THEN النظام SHALL ينتقل إلى نموذج البيانات الأساسية

3.3 THE النظام SHALL يطلب الحقول الأساسية التالية (مطلوبة):
- الاسم الكامل
- البريد الإلكتروني
- رقم الهاتف
- كلمة المرور
- تأكيد كلمة المرور
- checkbox للموافقة على الشروط والأحكام

3.4 IF نوع الحساب هو PLAYER THEN النظام SHALL يعرض حقول إضافية:
- السن (اختياري، رقم)
- مركز اللعب (dropdown: حارس مرمى، مدافع، وسط، مهاجم)

3.5 IF نوع الحساب هو PARENT THEN النظام SHALL لا يطلب حقول إضافية

3.6 THE النظام SHALL يتحقق من صحة البريد الإلكتروني باستخدام regex pattern

3.7 IF البريد الإلكتروني مستخدم مسبقاً THEN النظام SHALL يعرض رسالة خطأ "البريد الإلكتروني مسجل مسبقاً"

3.8 THE النظام SHALL يتطلب كلمة مرور بطول 8 أحرف على الأقل

3.9 THE النظام SHALL يتطلب كلمة مرور تحتوي على حرف كبير واحد على الأقل ورقم واحد على الأقل

3.10 IF كلمة المرور وتأكيدها غير متطابقين THEN النظام SHALL يعرض رسالة خطأ "كلمة المرور غير متطابقة"

3.11 IF المستخدم لم يوافق على الشروط والأحكام THEN النظام SHALL يمنع التسجيل ويعرض رسالة تنبيه

3.12 WHEN جميع البيانات صحيحة والنموذج مكتمل THEN النظام SHALL ينشئ User record جديد مع passwordHash

3.13 WHEN تم إنشاء User بنجاح THEN النظام SHALL ينشئ PlayerProfile أو ParentProfile حسب accountType

3.14 WHEN التسجيل مكتمل بنجاح THEN النظام SHALL يسجل دخول المستخدم تلقائياً

3.15 WHEN المستخدم مسجل دخوله تلقائياً بعد التسجيل THEN النظام SHALL يوجهه إلى dashboard المناسب

3.16 THE النظام SHALL يعرض رسائل الخطأ أسفل كل حقل مباشرة (inline validation)

3.17 THE النظام SHALL يمنع إرسال النموذج عدة مرات (double submission) أثناء المعالجة

### Requirement 4: صفحة تسجيل الدخول (Login)

**User Story**: كمستخدم مسجل، أريد تسجيل الدخول بسهولة وأمان للوصول إلى حسابي.

#### Acceptance Criteria

4.1 WHEN المستخدم يزور /login THEN النظام SHALL يعرض نموذج تسجيل الدخول يحتوي على:
- حقل البريد الإلكتروني
- حقل كلمة المرور
- زر "تسجيل الدخول"

4.2 THE النظام SHALL يعرض رابط "نسيت كلمة المرور؟" (placeholder - غير وظيفي في هذه المرحلة)

4.3 THE النظام SHALL يعرض رابط "ليس لديك حساب؟ سجّل الآن" يوجه إلى /register

4.4 WHEN المستخدم يدخل بريد وكلمة مرور صحيحة THEN النظام SHALL ينشئ جلسة JWT

4.5 WHEN تسجيل الدخول ناجح وaccountType=PLAYER THEN النظام SHALL يوجه المستخدم إلى /dashboard/player

4.6 WHEN تسجيل الدخول ناجح وaccountType=PARENT THEN النظام SHALL يوجه المستخدم إلى /dashboard/parent

4.7 IF البريد الإلكتروني غير موجود في قاعدة البيانات THEN النظام SHALL يعرض رسالة خطأ عامة "البريد أو كلمة المرور غير صحيحة"

4.8 IF كلمة المرور غير صحيحة THEN النظام SHALL يعرض رسالة خطأ عامة "البريد أو كلمة المرور غير صحيحة"

4.9 THE النظام SHALL لا يكشف عن وجود أو عدم وجود البريد في قاعدة البيانات (security best practice)

4.10 THE النظام SHALL يعرض مؤشر تحميل (loading state) أثناء عملية تسجيل الدخول

4.11 THE النظام SHALL يمنع إرسال النموذج عدة مرات أثناء المعالجة

### Requirement 5: Dashboard اللاعب (Player Dashboard)

**User Story**: كلاعب، أريد الوصول إلى لوحة تحكم شخصية تعرض ملفي الشخصي، برنامجي التدريبي، وحالة اشتراكي.

#### Acceptance Criteria

5.1 WHEN لاعب مسجل دخوله يزور /dashboard/player THEN النظام SHALL يعرض layout يحتوي على sidebar على اليمين (RTL)

5.2 THE sidebar SHALL يحتوي على:
- صورة المستخدم (avatar افتراضي)
- الاسم الكامل
- نوع الحساب: "لاعب"
- روابط التنقل: البروفايل، البرنامج التدريبي، الاشتراك، الإعدادات، تسجيل الخروج

5.3 THE النظام SHALL يعرض 4 تبويبات رئيسية: البروفايل، البرنامج التدريبي، الاشتراك، الإعدادات

5.4 WHEN التبويب النشط هو "البروفايل" THEN النظام SHALL يعرض:
- الاسم الكامل (قابل للتعديل)
- البريد الإلكتروني (للعرض فقط - غير قابل للتعديل)
- رقم الهاتف (قابل للتعديل)
- مركز اللعب (قابل للتعديل)
- السن (قابل للتعديل)
- المستوى البدني (للعرض فقط - يتم تعديله من Admin)

5.5 WHEN اللاعب يعدل البيانات في تبويب البروفايل THEN النظام SHALL يحفظ التغييرات في قاعدة البيانات

5.6 WHEN التبويب النشط هو "البرنامج التدريبي" THEN النظام SHALL يعرض:
- عنوان البرنامج
- وصف البرنامج
- زر "تحميل PDF" إذا كان fileUrl موجود
- زر "مشاهدة الفيديو" أو embed يوتيوب إذا كان videoUrl موجود

5.7 IF اللاعب ليس لديه TrainingProgram مسجل THEN النظام SHALL يعرض رسالة "لم يتم رفع برنامج تدريبي بعد"

5.8 WHEN التبويب النشط هو "الاشتراك" THEN النظام SHALL يعرض:
- تاريخ نهاية الاشتراك (subscriptionEnd)
- عدد الأيام المتبقية (محسوب من subscriptionEnd)
- شريط تقدم (progress bar) يوضح نسبة الوقت المتبقي
- عدد الحصص المتبقية (من API خارجي - placeholder في هذه المرحلة)

5.9 IF عدد الأيام المتبقية أقل من 7 THEN النظام SHALL يعرض تحذير بلون أحمر "اشتراكك على وشك الانتهاء!"

5.10 IF subscriptionEnd في الماضي THEN النظام SHALL يعرض رسالة "اشتراكك منتهي"

5.11 WHEN التبويب النشط هو "الإعدادات" THEN النظام SHALL يعرض:
- نموذج تغيير كلمة المرور (كلمة المرور القديمة + الجديدة + التأكيد)
- زر "حذف الحساب" بلون أحمر

5.12 WHEN اللاعب يحاول تغيير كلمة المرور THEN النظام SHALL يتحقق من كلمة المرور القديمة أولاً

5.13 IF كلمة المرور القديمة غير صحيحة THEN النظام SHALL يعرض رسالة خطأ "كلمة المرور القديمة غير صحيحة"

5.14 WHEN كلمة المرور الجديدة صحيحة ومطابقة THEN النظام SHALL يحدث passwordHash في قاعدة البيانات

5.15 WHEN اللاعب ينقر على "حذف الحساب" THEN النظام SHALL يعرض مربع تأكيد قبل الحذف

5.16 WHEN اللاعب يؤكد حذف الحساب THEN النظام SHALL يحذف User, PlayerProfile, و TrainingProgram من قاعدة البيانات

5.17 WHEN الحذف مكتمل THEN النظام SHALL يسجل خروج المستخدم ويوجهه إلى الصفحة الرئيسية

### Requirement 6: Dashboard ولي الأمر (Parent Dashboard)

**User Story**: كولي أمر، أريد الوصول إلى لوحة تحكم لمتابعة ملفات أبنائي اللاعبين وحالة اشتراكاتهم.

#### Acceptance Criteria

6.1 WHEN ولي أمر مسجل دخوله يزور /dashboard/parent THEN النظام SHALL يعرض layout مشابه لـ player dashboard مع sidebar على اليمين

6.2 THE sidebar SHALL يحتوي على نفس العناصر مع استبدال "البرنامج التدريبي" بـ "أبنائي اللاعبين"

6.3 THE النظام SHALL يعرض 3 تبويبات رئيسية: البروفايل، أبنائي اللاعبين، الإعدادات

6.4 WHEN التبويب النشط هو "البروفايل" THEN النظام SHALL يعرض:
- الاسم الكامل (قابل للتعديل)
- البريد الإلكتروني (للعرض فقط)
- رقم الهاتف (قابل للتعديل)

6.5 WHEN ولي الأمر يعدل البيانات THEN النظام SHALL يحفظ التغييرات في ParentProfile

6.6 WHEN التبويب النشط هو "أبنائي اللاعبين" THEN النظام SHALL يعرض قائمة بجميع PlayerProfile records التي parentId تساوي ParentProfile.id

6.7 IF ولي الأمر لديه أبناء مرتبطين THEN النظام SHALL يعرض لكل ابن:
- الاسم الكامل
- مركز اللعب
- المستوى البدني
- تاريخ انتهاء الاشتراك
- زر "عرض التفاصيل"

6.8 WHEN ولي الأمر ينقر على "عرض التفاصيل" لابن THEN النظام SHALL يعرض صفحة تفصيلية لملف اللاعب (للعرض فقط)

6.9 IF ولي الأمر ليس لديه أبناء مرتبطين (parentId = null لجميع اللاعبين) THEN النظام SHALL يعرض رسالة "لم يتم ربط أي لاعب بحسابك بعد. تواصل مع الإدارة."

6.10 THE النظام SHALL لا يعرض تبويب "البرنامج التدريبي" لولي الأمر

6.11 THE النظام SHALL لا يعرض تبويب "الاشتراك" لولي الأمر

6.12 THE النظام SHALL لا يعرض "عدد الحصص المتبقية" لولي الأمر

6.13 WHEN التبويب النشط هو "الإعدادات" THEN النظام SHALL يعرض نفس خيارات اللاعب (تغيير كلمة المرور + حذف الحساب)

6.14 WHEN ولي الأمر يحذف حسابه THEN النظام SHALL لا يحذف حسابات أبنائه (PlayerProfile.parentId يصبح null فقط)

### Requirement 7: حماية الصفحات والتوجيه (Middleware & Route Protection)

**User Story**: كمطور، أحتاج إلى حماية الصفحات الحساسة ومنع الوصول غير المصرح به.

#### Acceptance Criteria

7.1 THE النظام SHALL ينشئ middleware في src/middleware.ts للتحقق من الجلسات

7.2 THE النظام SHALL يحمي المسارات التالية:
- /dashboard/player
- /dashboard/parent
- /profile/*

7.3 WHEN مستخدم غير مسجل دخوله يحاول زيارة صفحة محمية THEN النظام SHALL يوجهه إلى /login

7.4 WHEN مستخدم بـ accountType=PLAYER يحاول زيارة /dashboard/parent THEN النظام SHALL يوجهه إلى /dashboard/player

7.5 WHEN مستخدم بـ accountType=PARENT يحاول زيارة /dashboard/player THEN النظام SHALL يوجهه إلى /dashboard/parent

7.6 THE النظام SHALL يسمح بالوصول الحر للمسارات التالية:
- / (الصفحة الرئيسية)
- /login
- /register
- /about
- /contact
- أي صفحة عامة أخرى

7.7 THE النظام SHALL يفحص صحة JWT token على server-side قبل عرض أي صفحة محمية

7.8 IF JWT token منتهي الصلاحية أو غير صالح THEN النظام SHALL يسجل خروج المستخدم ويوجهه إلى /login

7.9 THE النظام SHALL يخزن معلومات الجلسة في httpOnly cookies فقط

7.10 THE النظام SHALL لا يعتمد على client-side checks فقط لحماية الصفحات

### Requirement 8: متطلبات الواجهة (UI/UX Requirements)

**User Story**: كمستخدم، أريد واجهة مستخدم جميلة ومتسقة مع تصميم الموقع الحالي وسهلة الاستخدام.

#### Acceptance Criteria

8.1 THE النظام SHALL يستخدم نفس design system الموجود في الموقع:
- الخلفية الرئيسية: #F7F7F7 أو أبيض
- اللون الأساسي: #2d8a4e (أخضر)
- اللون الثانوي: #c9c5b2 (بيج)
- لون التحذير/الخطر: #ff4444
- الخط: Shubbak

8.2 THE النظام SHALL يدعم RTL (Right-to-Left) بالكامل للغة العربية

8.3 THE النظام SHALL يدعم LTR (Left-to-Right) للغة الإنجليزية

8.4 THE sidebar في dashboard SHALL يتبع التصميم التالي:
- خلفية بيضاء (#FFFFFF)
- border رفيع على اليسار (في RTL) بلون #E5E5E5
- الرابط النشط يكون بلون #2d8a4e مع خلفية فاتحة
- hover state: خلفية رمادي فاتح (#F5F5F5)

8.5 THE cards/containers SHALL تتبع التصميم التالي:
- border-radius: 12px
- box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08)
- padding: 1.5rem

8.6 THE form inputs SHALL تتبع التصميم التالي:
- border: 1px solid #D1D5DB
- border-radius: 8px
- padding: 0.75rem 1rem
- focus state: border لون #2d8a4e + ring خفيف

8.7 WHEN يوجد خطأ في حقل THEN النظام SHALL يعرض رسالة الخطأ باللون #ff4444 أسفل الحقل مباشرة

8.8 THE buttons SHALL تتبع التصميم التالي:
- الزر الأساسي: خلفية #2d8a4e، نص أبيض
- الزر الثانوي: خلفية #c9c5b2، نص داكن
- زر الخطر: خلفية #ff4444، نص أبيض
- hover: تعتيم 10%
- disabled: opacity 50%

8.9 THE النظام SHALL يكون responsive ويعمل بشكل صحيح على:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

8.10 WHEN الشاشة أصغر من 768px THEN النظام SHALL يحول sidebar إلى:
- Hamburger menu في الأعلى، أو
- Bottom navigation bar، أو
- Top tabs

8.11 THE النظام SHALL يستخدم Tailwind CSS utility classes للتنسيق

8.12 THE النظام SHALL يظهر loading states مناسبة أثناء:
- تسجيل الدخول
- التسجيل
- حفظ البيانات
- تحميل الصفحات

8.13 THE النظام SHALL يظهر toast notifications أو alert messages للعمليات الناجحة والفاشلة

8.14 THE النظام SHALL يستخدم animations ناعمة للانتقالات (transitions) بمدة لا تزيد عن 300ms

### Requirement 9: الأمان وحماية البيانات (Security Requirements)

**User Story**: كمستخدم، أريد أن تكون بياناتي الشخصية محمية ومؤمنة ضد الاختراقات.

#### Acceptance Criteria

9.1 THE النظام SHALL لا يحفظ كلمات المرور كنص واضح (plain text) أبداً

9.2 THE النظام SHALL يستخدم bcrypt لتشفير كلمات المرور مع salt rounds >= 10

9.3 THE النظام SHALL لا يستخدم localStorage أو sessionStorage لتخزين JWT tokens أو session data

9.4 THE النظام SHALL يستخدم httpOnly cookies لتخزين JWT tokens

9.5 THE النظام SHALL يضع secure flag على cookies في production environment

9.6 THE النظام SHALL يضع sameSite flag على cookies لمنع CSRF attacks

9.7 THE النظام SHALL يفحص صحة JWT token على server-side لكل طلب لصفحة محمية

9.8 THE النظام SHALL يستخدم environment variables لتخزين:
- DATABASE_URL
- NEXTAUTH_SECRET
- NEXTAUTH_URL

9.9 THE النظام SHALL لا يكشف عن معلومات حساسة في رسائل الخطأ (مثل وجود أو عدم وجود بريد في قاعدة البيانات)

9.10 THE النظام SHALL يستخدم HTTPS في production environment

9.11 THE النظام SHALL يحد من عدد محاولات تسجيل الدخول الفاشلة (rate limiting) - placeholder في هذه المرحلة

9.12 THE النظام SHALL يتحقق من صحة جميع المدخلات (input validation) على server-side قبل حفظها في قاعدة البيانات

9.13 THE النظام SHALL يمنع SQL injection attacks باستخدام Prisma ORM parameterized queries

9.14 THE النظام SHALL يمنع XSS attacks بتنظيف المدخلات وعدم استخدام dangerouslySetInnerHTML إلا للضرورة

### Requirement 10: التكامل مع API خارجي (External API Integration)

**User Story**: كإدارة، أريد أن يتكامل النظام مع API خارجي لإدارة الحصص التدريبية.

#### Acceptance Criteria

10.1 THE النظام SHALL يوفر endpoint أو utility function لجلب عدد الحصص المتبقية من API خارجي

10.2 THE النظام SHALL يعرض "جاري التحميل..." أثناء جلب بيانات الحصص من API خارجي

10.3 IF API الخارجي غير متوفر أو يفشل THEN النظام SHALL يعرض رسالة "غير متوفر حالياً" بدلاً من رقم الحصص

10.4 THE النظام SHALL يخزن API endpoint في environment variable

10.5 THE النظام SHALL يستخدم try-catch للتعامل مع أخطاء API الخارجي دون تعطيل باقي الصفحة

10.6 THE النظام SHALL يرسل userId أو playerId إلى API الخارجي للحصول على بيانات الحصص الخاصة باللاعب

10.7 IF API الخارجي لم يتم تطويره بعد THEN النظام SHALL يعرض placeholder text "سيتم التحديث قريباً"

### Requirement 11: إدارة الجلسات (Session Management)

**User Story**: كمستخدم، أريد أن تبقى جلستي نشطة لفترة معقولة دون الحاجة لتسجيل الدخول مراراً.

#### Acceptance Criteria

11.1 THE النظام SHALL يحفظ الجلسة لمدة 7 أيام بشكل افتراضي

11.2 WHEN المستخدم ينقر "تسجيل الخروج" THEN النظام SHALL يحذف JWT token من cookies

11.3 WHEN المستخدم يسجل الخروج THEN النظام SHALL يوجهه إلى الصفحة الرئيسية /

11.4 WHEN JWT token ينتهي THEN النظام SHALL يطلب من المستخدم تسجيل الدخول مجدداً

11.5 THE النظام SHALL يتحقق من صحة الجلسة على server-side لكل navigation لصفحة محمية

11.6 THE النظام SHALL يحدّث updatedAt timestamp في User record عند كل تسجيل دخول ناجح

11.7 THE النظام SHALL يسمح بجلسة واحدة نشطة فقط لكل مستخدم (optional - يمكن السماح بعدة أجهزة)

### Requirement 12: التحقق من البيانات (Data Validation)

**User Story**: كمطور، أحتاج إلى التأكد من صحة البيانات المدخلة قبل حفظها في قاعدة البيانات.

#### Acceptance Criteria

12.1 THE النظام SHALL يتحقق من صحة البريد الإلكتروني باستخدام regex pattern قبل القبول

12.2 THE النظام SHALL يتحقق من أن رقم الهاتف يحتوي على أرقام فقط ويتراوح بين 10-15 رقم

12.3 THE النظام SHALL يتحقق من أن الاسم الكامل لا يحتوي على أحرف خاصة (Special characters)

12.4 THE النظام SHALL يتحقق من أن السن (age) رقم بين 5 و 100

12.5 THE النظام SHALL يتحقق من أن مركز اللعب (position) واحد من القيم المحددة:
- حارس مرمى
- مدافع
- وسط
- مهاجم

12.6 THE النظام SHALL يتحقق من أن المستوى البدني (physicalLevel) واحد من القيم:
- مبتدئ
- متوسط
- متقدم

12.7 IF أي حقل مطلوب فارغ THEN النظام SHALL يعرض رسالة خطأ "هذا الحقل مطلوب"

12.8 THE النظام SHALL ينفذ validation على server-side و client-side معاً

12.9 THE النظام SHALL يمنع إرسال النموذج إذا كان هناك أي خطأ validation

12.10 THE النظام SHALL يظهر رسائل الخطأ باللغة العربية بوضوح

### Requirement 13: إدارة الأخطاء (Error Handling)

**User Story**: كمستخدم، أريد رسائل خطأ واضحة ومفيدة عندما يحدث خطأ.

#### Acceptance Criteria

13.1 WHEN يحدث خطأ في قاعدة البيانات THEN النظام SHALL يعرض رسالة "حدث خطأ، يرجى المحاولة لاحقاً"

13.2 WHEN يفشل تسجيل الدخول THEN النظام SHALL يعرض رسالة "البريد الإلكتروني أو كلمة المرور غير صحيحة"

13.3 WHEN يفشل التسجيل بسبب بريد مكرر THEN النظام SHALL يعرض رسالة "البريد الإلكتروني مسجل مسبقاً"

13.4 WHEN يحدث خطأ في Auth.js THEN النظام SHALL يوجه المستخدم إلى /auth/error مع رسالة مناسبة

13.5 THE النظام SHALL يسجل (log) الأخطاء في console للمطورين دون كشفها للمستخدم

13.6 THE النظام SHALL يستخدم try-catch blocks في جميع server actions

13.7 THE النظام SHALL يعرض error boundary component للتعامل مع أخطاء React

13.8 IF صفحة غير موجودة (404) THEN النظام SHALL يعرض صفحة 404 مخصصة

13.9 IF خطأ server (500) THEN النظام SHALL يعرض صفحة خطأ مخصصة

13.10 THE النظام SHALL لا يكشف عن stack traces أو معلومات حساسة في رسائل الخطأ للمستخدم النهائي

### Requirement 14: الأداء والتحسين (Performance Requirements)

**User Story**: كمستخدم، أريد أن يكون الموقع سريعاً وسلساً في الاستخدام.

#### Acceptance Criteria

14.1 THE النظام SHALL يستخدم Next.js App Router مع Server Components لتحسين الأداء

14.2 THE النظام SHALL يستخدم dynamic imports للمكونات الكبيرة (lazy loading)

14.3 THE النظام SHALL يستخدم Prisma query optimization (select specific fields)

14.4 THE النظام SHALL يخزن session في JWT بدلاً من database lookups لكل طلب

14.5 THE النظام SHALL يستخدم Tailwind CSS JIT mode لتقليل حجم CSS bundle

14.6 THE النظام SHALL يحمل الصور بتنسيق WebP حيثما أمكن

14.7 THE النظام SHALL يستخدم Next.js Image component للصور لتحسين التحميل

14.8 THE النظام SHALL يحقق Core Web Vitals جيدة:
- LCP (Largest Contentful Paint) < 2.5s
- FID (First Input Delay) < 100ms
- CLS (Cumulative Layout Shift) < 0.1

14.9 THE النظام SHALL يستخدم server-side rendering (SSR) للصفحات الأساسية

14.10 THE النظام SHALL يستخدم client-side navigation للانتقالات بين الصفحات

### Requirement 15: Accessibility (إمكانية الوصول)

**User Story**: كمستخدم ذو احتياجات خاصة، أريد أن أتمكن من استخدام الموقع بسهولة.

#### Acceptance Criteria

15.1 THE النظام SHALL يستخدم semantic HTML elements (header, nav, main, aside, footer)

15.2 THE النظام SHALL يوفر alt text لجميع الصور

15.3 THE النظام SHALL يستخدم proper heading hierarchy (h1, h2, h3)

15.4 THE النظام SHALL يوفر focus indicators واضحة للعناصر التفاعلية

15.5 THE النظام SHALL يستخدم aria-labels للأيقونات والأزرار بدون نص

15.6 THE النظام SHALL يوفر keyboard navigation لجميع الوظائف

15.7 THE النظام SHALL يحقق contrast ratio مناسب (WCAG AA standard: 4.5:1 للنصوص)

15.8 THE النظام SHALL يعرض error messages بطريقة يمكن لـ screen readers قراءتها

15.9 THE النظام SHALL يستخدم form labels مرتبطة بـ inputs باستخدام htmlFor

15.10 THE النظام SHALL يوفر skip navigation link للانتقال للمحتوى الرئيسي

## Technical Dependencies

### Core Dependencies
- next@16.4.6
- react@19.x
- typescript@^5
- tailwindcss@^4
- prisma@^6
- @prisma/client@^6
- next-auth@beta (v5)
- @auth/prisma-adapter@latest
- bcryptjs@^2.4.3
- @types/bcryptjs

### Development Dependencies
- @types/node
- @types/react
- @types/react-dom
- eslint
- eslint-config-next
- typescript

### Database
- PostgreSQL (production)
- Connection via DATABASE_URL environment variable

### Environment Variables Required
```
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="<random-secret>"
NEXTAUTH_URL="http://localhost:3000"
EXTERNAL_API_ENDPOINT="<api-url>" (for training sessions)
```

## Success Criteria

يعتبر المشروع ناجحاً عندما:

1. ✅ جميع Prisma models تم إنشاؤها ومهاجرتها بنجاح
2. ✅ المستخدمون يمكنهم التسجيل (لاعب أو ولي أمر) بنجاح
3. ✅ المستخدمون يمكنهم تسجيل الدخول والخروج بنجاح
4. ✅ كلمات المرور محفوظة بشكل آمن (bcrypt hashed)
5. ✅ اللاعبون يمكنهم رؤية dashboard الخاص بهم مع جميع التبويبات
6. ✅ أولياء الأمور يمكنهم رؤية dashboard الخاص بهم وقائمة أبنائهم
7. ✅ الصفحات المحمية لا يمكن الوصول إليها بدون تسجيل دخول
8. ✅ PLAYER لا يمكنه الوصول لـ parent dashboard (والعكس)
9. ✅ الواجهة متسقة مع design system الموقع (نفس الألوان والخطوط)
10. ✅ الموقع responsive على جميع الأجهزة
11. ✅ جميع validations تعمل بشكل صحيح
12. ✅ لا توجد security vulnerabilities (plain text passwords, exposed tokens, etc.)

## Future Enhancements (Out of Scope)

- لوحة تحكم Admin لإدارة المستخدمين
- نظام استرجاع كلمة المرور عبر البريد الإلكتروني
- نظام الإشعارات (عند انتهاء الاشتراك، رفع برنامج جديد)
- رفع الصور الشخصية (avatars)
- Multi-language support (إضافة الإنجليزية بشكل كامل)
- Social login (Google, Facebook)
- Two-factor authentication (2FA)
- Activity logs (تسجيل نشاطات المستخدم)
- Export data (تصدير البيانات الشخصية)
