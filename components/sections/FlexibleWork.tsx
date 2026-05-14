import Image from "next/image";

const perks = [
  { label: "Choose Your Shifts", icon: "📅" },
  { label: "Earn Per Shift", icon: "💰" },
  { label: "Build Your Profile", icon: "👤" },
  { label: "Work Anywhere", icon: "📍" },
  { label: "Get Verified", icon: "✅" },
  { label: "Instant Payments", icon: "⚡" },
];

export default function FlexibleWork() {
  return (
    <section className="py-24 px-6 bg-[#F5EBDB]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Text */}
          <div className="flex-1 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-[#FFC77D]/30 border border-[#FFC77D] rounded-full px-4 py-1.5 text-xs text-[#B07A30] font-semibold mb-5">
              For Professionals
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              Flexible Shift Work<br />For Healthcare<br />Professionals
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8 max-w-md">
              Whether you&apos;re a doctor, nurse, lab technician, or pharmacist — Medico Link lets you work on your own terms. Pick your shifts, set your schedule, and get paid per shift.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {perks.map((p) => (
                <div key={p.label} className="flex items-center gap-3 bg-white rounded-xl p-4 hover:bg-[#D9EEE4] transition-colors shadow-sm">
                  <span className="text-xl">{p.icon}</span>
                  <span className="text-sm font-semibold text-gray-800">{p.label}</span>
                </div>
              ))}
            </div>
            <a href="#" className="inline-block bg-[#2E865E] text-white font-bold px-8 py-4 rounded-full hover:bg-[#236B4A] transition-all shadow-lg shadow-[#2E865E]/20 hover:-translate-y-0.5">
              Join as a Professional
            </a>
          </div>

          {/* Phone duo */}
          <div className="flex-1 flex justify-center gap-4 order-1 lg:order-2">
            <div className="w-48 rounded-[2rem] overflow-hidden shadow-2xl border-[5px] border-white self-start mt-10">
              <Image src="/assets/app-search.png" alt="Job search screen" width={192} height={400} className="w-full" />
            </div>
            <div className="w-48 rounded-[2rem] overflow-hidden shadow-2xl border-[5px] border-white self-end mb-10">
              <Image src="/assets/app-active.png" alt="Active shift screen" width={192} height={400} className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
