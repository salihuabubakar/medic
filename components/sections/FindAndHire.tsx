const workerRoles = ["Doctor", "Nurse", "Lab Technician", "Pharmacist", "Physiotherapist", "Radiologist"];
const hospitalFeatures = ["Post shifts instantly", "Verified professionals only", "Shift-based contracts", "Built-in payment system", "Shift log & compliance tracking"];

export default function FindAndHire() {
  return (
    <section id="hire" className="py-24 px-6 bg-[#F7F7F7]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-white border border-[#2E865E]/20 rounded-full px-4 py-1.5 text-xs text-[#2E865E] font-semibold mb-4">
            For Everyone
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">Find Your Next Job<br />And Hire</h2>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* For workers */}
          <div className="flex-1 bg-[#D9EEE4] rounded-3xl p-8 flex flex-col border border-[#2E865E]/10">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm">🏥</div>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-3">Find Your Next Job</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Thousands of shift opportunities across Nigeria. Apply instantly, work flexibly, and get paid reliably after every shift.
            </p>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">Open To</p>
            <ul className="space-y-2 mb-8 flex-1">
              {workerRoles.map((role) => (
                <li key={role} className="flex items-center gap-2.5 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 bg-[#2E865E] rounded-full" />{role}
                </li>
              ))}
            </ul>
            <a href="#" className="block bg-[#2E865E] text-white font-bold py-4 rounded-2xl text-center hover:bg-[#236B4A] transition-all shadow-lg shadow-[#2E865E]/20 hover:-translate-y-0.5">
              Find Jobs →
            </a>
          </div>

          {/* Divider */}
          <div className="hidden md:flex flex-col items-center justify-center px-2">
            <div className="w-px flex-1 bg-gray-300" />
            <div className="w-10 h-10 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center text-xs font-bold text-gray-400 my-3">OR</div>
            <div className="w-px flex-1 bg-gray-300" />
          </div>

          {/* For hospitals */}
          <div className="flex-1 bg-[#87CEEA]/15 rounded-3xl p-8 flex flex-col border border-[#87CEEA]/30">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm">🏨</div>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-3">Hire Professionals</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Post your shift requirements and connect with verified, credentialed healthcare professionals immediately — no agency fees.
            </p>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">What You Get</p>
            <ul className="space-y-2 mb-8 flex-1">
              {hospitalFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 bg-[#87CEEA] rounded-full" />{f}
                </li>
              ))}
            </ul>
            <a href="#" className="block bg-[#FFC77D] text-white font-bold py-4 rounded-2xl text-center hover:bg-[#F0A94A] transition-all shadow-lg shadow-[#FFC77D]/30 hover:-translate-y-0.5">
              Post a Job →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
