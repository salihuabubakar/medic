import Image from "next/image";

const screens = [
  { src: "/assets/app-search.png", label: "Search Jobs" },
  { src: "/assets/app-offer.png", label: "Job Offers" },
  { src: "/assets/app-active.png", label: "Active Shifts" },
  { src: "/assets/app-detail.png", label: "Job Details" },
];

const features = [
  { emoji: "🔍", title: "Search & Apply", desc: "Browse hundreds of verified healthcare job listings and apply in seconds.", bg: "bg-[#D9EEE4]", text: "text-[#2E865E]" },
  { emoji: "📋", title: "Manage Shifts", desc: "Track check-ins, check-outs, and shift logs all in one intuitive place.", bg: "bg-[#87CEEA]/20", text: "text-[#3A8FAA]" },
  { emoji: "💳", title: "Secure Payments", desc: "Get paid reliably after every shift with built-in payment protection.", bg: "bg-[#FFC77D]/20", text: "text-[#B07A30]" },
];

export default function PlatformShowcase() {
  return (
    <section className="py-24 px-6 bg-[#F7F7F7]">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white border border-[#2E865E]/20 rounded-full px-4 py-1.5 text-xs text-[#2E865E] font-semibold mb-4 shadow-sm">
            The Solution
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">A Platform That<br />Bridges The Gap</h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">Everything you need — from job discovery to payment — in one beautifully simple app.</p>
        </div>

        {/* Phone mockups */}
        <div className="flex flex-wrap justify-center gap-5 mb-16">
          {screens.map((screen, i) => (
            <div key={screen.label} className="flex flex-col items-center gap-3">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-[5px] border-white hover:-translate-y-2 transition-transform duration-300" style={{ transitionDelay: `${i * 60}ms` }}>
                <Image src={screen.src} alt={screen.label} width={160} height={340} className="w-40 object-cover" />
              </div>
              <span className="text-xs font-semibold text-gray-500 tracking-wide uppercase">{screen.label}</span>
            </div>
          ))}
        </div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center text-2xl mb-5`}>{f.emoji}</div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
