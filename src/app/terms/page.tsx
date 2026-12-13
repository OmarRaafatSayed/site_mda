import Link from "next/link"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">الشروط والأحكام</h1>

        <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. القبول والموافقة</h2>
            <p>
              باستخدام منصة نادي MDA لكرة القدم، فإنك توافق على الالتزام بهذه الشروط
              والأحكام. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام المنصة.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. الحسابات</h2>
            <p>
              عند إنشاء حساب، يجب عليك تقديم معلومات دقيقة وكاملة. أنت مسؤول عن الحفاظ
              على سرية كلمة المرور الخاصة بك وعن جميع الأنشطة التي تحدث تحت حسابك.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. الخصوصية</h2>
            <p>
              نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. يتم استخدام المعلومات التي
              نجمعها لتحسين خدماتنا وتوفير تجربة أفضل للاعبين وأولياء الأمور.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. الاشتراكات والمدفوعات</h2>
            <p>
              جميع رسوم الاشتراك والتدريب نهائية وغير قابلة للاسترداد إلا في حالات
              استثنائية يتم تحديدها من قبل إدارة النادي.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. سلوك المستخدم</h2>
            <p>
              يتوقع من جميع المستخدمين التصرف باحترام ومسؤولية. أي سلوك غير لائق أو
              مسيء قد يؤدي إلى تعليق أو إنهاء الحساب.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. البرامج التدريبية</h2>
            <p>
              البرامج التدريبية المتاحة على المنصة هي ملكية فكرية لنادي MDA ولا يجوز
              نسخها أو توزيعها دون إذن مسبق.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. إخلاء المسؤولية</h2>
            <p>
              نادي MDA غير مسؤول عن أي إصابات أو حوادث قد تحدث أثناء التدريبات أو
              المباريات. يوصى بشدة بالحصول على تأمين صحي مناسب.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. التعديلات</h2>
            <p>
              نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إخطار المستخدمين
              بأي تغييرات جوهرية.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. الاتصال</h2>
            <p>
              لأي استفسارات حول هذه الشروط والأحكام، يرجى التواصل معنا عبر البريد
              الإلكتروني أو الهاتف المتاح على الموقع.
            </p>
          </section>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500 text-center mb-4">
            آخر تحديث: ديسمبر 2026
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex justify-center py-2 px-6 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-[#2d8a4e] hover:bg-[#246d3d]"
            >
              العودة للتسجيل
            </Link>
            <Link
              href="/"
              className="inline-flex justify-center py-2 px-6 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              الصفحة الرئيسية
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
