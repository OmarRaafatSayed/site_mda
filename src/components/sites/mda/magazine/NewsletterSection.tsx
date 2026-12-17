"use client";

import { useState } from "react";
import { Mail, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setSuccess(true);
      setLoading(false);
      toast.success("تم الاشتراك بنجاح!");
      setEmail("");

      setTimeout(() => setSuccess(false), 5000);
    }, 1000);
  }

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2d8a4e] via-[#246d3d] to-[#1a5c34] p-12 md:p-16 text-center shadow-2xl">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#a5fe3d] opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-black opacity-20 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
              <Mail className="w-8 h-8 text-white" />
            </div>

            <h2 className="font-[Shubbak] font-black text-3xl md:text-4xl text-white mb-4">
              اشترك في نشرتنا البريدية
            </h2>

            <p className="font-[Shubbak] text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              ووصلك كل جديد عن النادي، التدريبات، والمقالات الحصرية
            </p>

            {success ? (
              <div className="flex items-center justify-center gap-3 text-[#a5fe3d] text-lg font-[Shubbak] font-bold">
                <CheckCircle className="w-6 h-6" />
                <span>تم الاشتراك بنجاح! شكراً لك</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                <div className="flex gap-0 shadow-xl">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="بريدك الإلكتروني"
                    className="flex-1 bg-white text-[#0C0C0F] font-[Shubbak] text-base px-6 py-4 rounded-r-xl focus:outline-none placeholder:text-[#6B7280]"
                    disabled={loading}
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-[#a5fe3d] text-[#0C0C0F] font-[Shubbak] font-black text-base px-8 py-4 rounded-l-xl hover:bg-white transition-colors disabled:opacity-50"
                  >
                    {loading ? "جاري الإرسال..." : "اشترك"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
