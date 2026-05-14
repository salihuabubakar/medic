import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F5EBDB] pt-28 pb-0 min-h-[90vh] flex items-center">
      {/* Dot grid */}
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle, #2E865E 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      {/* Blue blob top-right */}
      <div className="absolute top-0 right-0 w-[460px] h-[460px] bg-[#87CEEA]/30 rounded-full blur-3xl -translate-y-1/3 translate-x-1/4 pointer-events-none" />
      {/* Cream blob bottom-left */}
      <div className="absolute bottom-0 left-0 w-[320px] h-[320px] bg-[#FFC77D]/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-10">

          {/* Left: copy */}
          <div className="flex-1 text-center lg:text-left z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-[#2E865E]/20 rounded-full px-4 py-1.5 text-xs text-[#2E865E] font-semibold mb-6 shadow-sm animate-fade-up">
              <span className="w-2 h-2 bg-[#FFC77D] rounded-full animate-pulse-dot" />
              Now live across Nigeria
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6 animate-fade-up delay-100">
              The Future Of{" "}
              <span className="text-[#2E865E]">Freelancing</span>{" "}
              For Health Workers
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8 animate-fade-up delay-200">
              Connect healthcare professionals with hospitals and clinics for flexible, shift-based work. Find your next shift or hire qualified staff — in minutes.
            </p>

            {/* Stats */}
            <div className="flex items-center gap-6 mb-9 justify-center lg:justify-start animate-fade-up delay-300">
              {[["500+", "Health Workers"], ["200+", "Hospitals"], ["98%", "Satisfaction"]].map(([num, label], i) => (
                <div key={label} className="flex items-center gap-6">
                  <div>
                    <p className="text-2xl font-extrabold text-gray-900">{num}</p>
                    <p className="text-xs text-gray-500">{label}</p>
                  </div>
                  {i < 2 && <div className="w-px h-10 bg-gray-300" />}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start animate-fade-up delay-400">
              <a href="#" className="bg-[#2E865E] text-white font-bold px-8 py-4 rounded-full hover:bg-[#236B4A] transition-all shadow-xl shadow-[#2E865E]/25 hover:-translate-y-0.5">
                Download App
              </a>
              <a href="#how-it-works" className="bg-white text-[#2E865E] font-bold px-8 py-4 rounded-full border-2 border-[#2E865E] hover:bg-[#D9EEE4] transition-all">
                How It Works
              </a>
            </div>
          </div>

          {/* Right: doctor + floating cards */}
          <div className="flex-1 relative flex justify-center lg:justify-end items-end min-h-[480px]">
            {/* Floating card top */}
            <div className="absolute top-8 left-0 lg:-left-4 bg-white rounded-2xl shadow-xl p-3.5 flex items-center gap-3 z-20 border border-[#87CEEA]/30 animate-float">
              <div className="w-10 h-10 rounded-full bg-[#87CEEA]/20 flex items-center justify-center text-xl flex-shrink-0">🏥</div>
              <div>
                <p className="text-xs font-bold text-gray-900 whitespace-nowrap">New Shift Available</p>
                <p className="text-xs text-gray-500 whitespace-nowrap">Lagos General Hospital</p>
              </div>
            </div>

            {/* Floating card bottom */}
            <div className="absolute bottom-20 right-0 lg:-right-4 bg-white rounded-2xl shadow-xl p-3.5 flex items-center gap-3 z-20 border border-[#FFC77D]/30 animate-float" style={{ animationDelay: "1.5s" }}>
              <div className="w-10 h-10 rounded-full bg-[#FFC77D]/20 flex items-center justify-center text-xl flex-shrink-0">💰</div>
              <div>
                <p className="text-xs font-bold text-gray-900 whitespace-nowrap">Payment Received</p>
                <p className="text-xs text-[#2E865E] font-semibold whitespace-nowrap">N250,000</p>
              </div>
            </div>

            <Image src="/assets/hero-doctor.png" alt="Healthcare professional" width={420} height={520} className="relative z-10 object-contain animate-fade-up delay-200" priority />
          </div>
        </div>
      </div>
    </section>
  );
}
