"use client";

import { useState } from "react";
import Image from "next/image";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 px-5 lg:px-6 bg-[#F7F7F7]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 lg:mb-14">
          <div className="inline-flex items-center gap-2 bg-[#F5EBDB] border border-[#FFC77D]/40 rounded-full px-4 py-1.5 text-xs text-gray-700 font-semibold mb-5">
            <span className="w-2 h-2 bg-[#87CEEA] rounded-full" />
            Get In Touch
          </div>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900">
            Contact Us
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* Photo — hidden on mobile */}
          <div className="hidden lg:block flex-1 w-full">
            <div className="rounded-2xl overflow-hidden shadow-md h-[460px] relative">
              <Image
                src="/assets/photo-doctor.png"
                alt="Healthcare professionals"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Form */}
          <div className="flex-1 w-full">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-14 h-14 bg-[#D9EEE4] rounded-full flex items-center justify-center text-2xl mb-4">
                  ✅
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Message Sent!
                </h3>
                <p className="text-gray-500 text-sm mb-6">
                  We&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({ name: "", email: "", message: "" });
                  }}
                  className="text-[#2E865E] text-sm font-semibold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <p className="text-gray-500 text-sm leading-relaxed mb-7 max-w-md">
                  Our health experts are here to address your questions. Help us
                  understand your issue. We&apos;d love to hear from you to
                  discuss your issue more.
                </p>
                <div className="space-y-4 lg:space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Full name"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2E865E] focus:ring-2 focus:ring-[#2E865E]/10 transition-all"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2E865E] focus:ring-2 focus:ring-[#2E865E]/10 transition-all"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Message
                    </label>
                    <textarea
                      placeholder="Type your message..."
                      rows={5}
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2E865E] focus:ring-2 focus:ring-[#2E865E]/10 transition-all resize-none"
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                    />
                  </div>
                  <button
                    onClick={handleSubmit}
                    className="bg-[#2E865E] text-white font-bold px-8 py-3.5 rounded hover:bg-[#236B4A] transition-all shadow-md shadow-[#2E865E]/20 hover:-translate-y-0.5 text-sm"
                  >
                    Send Message
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
