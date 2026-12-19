"use client";

import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

export function ContactFormEn() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <>
      {/* Map & Form Section */}
      <section className="bg-[#F5F5F5] py-20 px-6 md:px-11">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            
            {/* Google Map */}
            <div className="flex flex-col gap-6">
              <div>
                <span className="text-[#0C0C0F]/40 font-[Shubbak] text-sm tracking-widest">
                  [ Our Location ]
                </span>
                <h2 className="mt-4 font-[Shubbak] font-black text-3xl md:text-4xl text-[#0C0C0F]">
                  Come Visit Us
                </h2>
              </div>

              <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.123!2d31.012!3d30.021!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDAxJzE1LjYiTiAzMcKwMDAnNDMuMiJF!5e0!3m2!1sen!2seg!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="MDA Football Club Location"
                />
              </div>

              {/* Contact Details */}
              <div className="bg-white rounded-xl p-6 shadow-sm space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#2A8754] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="font-[Shubbak] font-bold text-[#0C0C0F] mb-1">Address</h3>
                    <p className="font-[Shubbak] text-sm text-[#0C0C0F]/70 leading-relaxed">
                      Building 12, Zone 4, Street 15<br />
                      Sheikh Zayed City, Giza, Cairo
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#2A8754] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="font-[Shubbak] font-bold text-[#0C0C0F] mb-1">Phone</h3>
                    <a
                      href="tel:+2012135941"
                      dir="ltr"
                      className="font-[Shubbak] text-sm text-[#2A8754] hover:text-[#0C0C0F] transition-colors"
                    >
                      +2012135941
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#2A8754] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="font-[Shubbak] font-bold text-[#0C0C0F] mb-1">Email</h3>
                    <a
                      href="mailto:info@mdafc.com"
                      dir="ltr"
                      className="font-[Shubbak] text-sm text-[#2A8754] hover:text-[#0C0C0F] transition-colors"
                    >
                      info@mdafc.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-lg">
              <div className="mb-8">
                <span className="text-[#0C0C0F]/40 font-[Shubbak] text-sm tracking-widest">
                  [ Contact Us ]
                </span>
                <h2 className="mt-4 font-[Shubbak] font-black text-3xl md:text-4xl text-[#0C0C0F]">
                  Send Us a Message
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label htmlFor="name" className="font-[Shubbak] text-sm text-[#0C0C0F] font-medium mb-2 block">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#F5F5F5] border-2 border-transparent focus:border-[#2A8754] text-[#0C0C0F] font-[Shubbak] text-sm py-3 px-4 rounded-lg outline-none transition-colors"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="font-[Shubbak] text-sm text-[#0C0C0F] font-medium mb-2 block">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#F5F5F5] border-2 border-transparent focus:border-[#2A8754] text-[#0C0C0F] font-[Shubbak] text-sm py-3 px-4 rounded-lg outline-none transition-colors"
                      placeholder="email@example.com"
                      dir="ltr"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="font-[Shubbak] text-sm text-[#0C0C0F] font-medium mb-2 block">
                      رقم Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#F5F5F5] border-2 border-transparent focus:border-[#2A8754] text-[#0C0C0F] font-[Shubbak] text-sm py-3 px-4 rounded-lg outline-none transition-colors"
                      placeholder="+20 123 456 7890"
                      dir="ltr"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="font-[Shubbak] text-sm text-[#0C0C0F] font-medium mb-2 block">
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    className="w-full bg-[#F5F5F5] border-2 border-transparent focus:border-[#2A8754] text-[#0C0C0F] font-[Shubbak] text-sm py-3 px-4 rounded-lg outline-none resize-none transition-colors"
                    placeholder="Write your message here..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#2A8754] text-white font-[Shubbak] font-bold text-base py-4 rounded-full hover:bg-[#AFFE3D] hover:text-[#0C0C0F] transition-colors"
                >
                  إرسال Message
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* WhatsApp Section */}
      <section className="bg-[#F5F5F5] py-16 md:py-24 px-6 md:px-10 lg:px-16">
        <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12 items-center">

          {/* Player decoration */}
          <div
            className="hidden md:block md:col-span-2 h-80"
            style={{
              backgroundImage: 'url("/wp/wp-content/uploads/2025/01/football-player-rixawy-prim.svg")',
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              backgroundSize: "contain",
            }}
          />

          {/* WhatsApp CTA */}
          <div className="md:col-span-3 bg-[#0C0C0F] rounded-3xl p-8 md:p-10 text-center">
            <div className="flex flex-col items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-[#25D366] flex items-center justify-center">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </div>
              
              <h2 className="font-[Shubbak] font-black text-2xl md:text-3xl text-white">
                Contact Us on WhatsApp
              </h2>
              
              <p className="font-[Shubbak] text-white/60 text-base max-w-md">
                Connect with us directly on WhatsApp — Questions? Suggestions? We are here for you.
              </p>

              <a
                href="https://wa.me/2001042599651"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 bg-[#25D366] text-white font-[Shubbak] font-bold text-base px-8 py-4 rounded-full hover:bg-[#20BA5A] transition-colors inline-flex items-center gap-3"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Start WhatsApp Conversation
              </a>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

