"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", role: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#F7F7F7]">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white border border-[#2E865E]/20 rounded-full px-4 py-1.5 text-xs text-[#2E865E] font-semibold mb-4 shadow-sm">
            Get In Touch
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">Contact Us</h2>
          <p className="text-gray-500 mt-3">Have questions? We&apos;d love to hear from you.</p>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100">
          {sent ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 bg-[#D9EEE4] rounded-full flex items-center justify-center text-3xl mx-auto mb-4">✅</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
              <p className="text-gray-500 text-sm">Thanks for reaching out. We&apos;ll get back to you within 24 hours.</p>
              <button onClick={() => { setSent(false); setForm({ name: "", email: "", role: "", message: "" }); }} className="mt-6 text-[#2E865E] text-sm font-semibold hover:underline">
                Send another message
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name <span className="text-red-400">*</span></label>
                  <input type="text" placeholder="Dr. Jane Smith"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2E865E] focus:ring-2 focus:ring-[#2E865E]/10 transition-all"
                    value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address <span className="text-red-400">*</span></label>
                  <input type="email" placeholder="jane@hospital.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2E865E] focus:ring-2 focus:ring-[#2E865E]/10 transition-all"
                    value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">I am a...</label>
                <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2E865E] focus:ring-2 focus:ring-[#2E865E]/10 transition-all bg-white text-gray-700"
                  value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  <option value="">Select your role</option>
                  <option value="professional">Healthcare Professional</option>
                  <option value="hospital">Hospital / Clinic</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message <span className="text-red-400">*</span></label>
                <textarea placeholder="Tell us how we can help..." rows={5}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2E865E] focus:ring-2 focus:ring-[#2E865E]/10 transition-all resize-none"
                  value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </div>
              <button onClick={handleSubmit}
                className="w-full bg-[#2E865E] text-white font-bold py-4 rounded-xl hover:bg-[#236B4A] transition-all shadow-lg shadow-[#2E865E]/20 hover:-translate-y-0.5 active:translate-y-0">
                Send Message
              </button>
              <p className="text-xs text-gray-400 text-center">We typically respond within 24 hours on business days.</p>
            </div>
          )}
        </div>

        {/* Contact info */}
        <div className="flex flex-wrap justify-center gap-8 mt-10 text-sm text-gray-500">
          <div className="flex items-center gap-2"><span>📧</span><span>hello@medicolink.ng</span></div>
          <div className="flex items-center gap-2"><span>📞</span><span>+234 800 000 0000</span></div>
          <div className="flex items-center gap-2"><span>📍</span><span>Lagos, Nigeria</span></div>
        </div>
      </div>
    </section>
  );
}
