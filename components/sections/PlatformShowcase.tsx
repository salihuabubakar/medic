import Image from "next/image";

export default function PlatformShowcase() {
  return (
    <section id="solution" className="relative overflow-hidden">

      {/* Top half — cream */}
      <div className="bg-[#FFC77D] pt-16 lg:pt-20 pb-0 px-5 lg:px-6 relative">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        {/* Circle accent */}
        <div className="absolute top-16 left-10 lg:left-16 w-8 h-8 lg:w-10 lg:h-10 rounded-full border-2 border-white/60" />
        {/* Plus accent */}
        <div className="absolute top-16 right-10 lg:right-16 text-white/50 text-3xl font-thin select-none">+</div>

        <div className="relative max-w-6xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-12 lg:mb-16">
            <div className="inline-flex items-center gap-2 bg-white/80 border border-white rounded-full px-4 py-1.5 text-xs text-[#2E865E] font-semibold mb-5 shadow-sm">
              <span className="w-2 h-2 bg-[#87CEEA] rounded-full" />
              Our Solution
            </div>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
              A Platform That<br />Bridges The Gap
            </h2>
            <p className="text-gray-700 text-sm max-w-xs lg:max-w-lg mx-auto leading-relaxed">
              The easy, transparent fulfillment of your increasingly active medical healthcare offering both locum and full-time opportunities.
            </p>
          </div>

          {/* Phones — straddling both bg sections */}
          {/* Desktop: 3 phones */}
          <div className="hidden lg:flex items-end justify-center gap-0 relative z-10">
            <div className="w-56 rounded-[2.2rem] overflow-hidden shadow-2xl border-[5px] border-gray-900 translate-x-8 translate-y-10 z-10 opacity-95">
              <Image src="/assets/app-search.png" alt="Search jobs" width={224} height={460} className="w-full" />
            </div>
            <div className="w-64 rounded-[2.2rem] overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.3)] border-[5px] border-gray-900 z-20 relative">
              <Image src="/assets/app-offer.png" alt="Job offer" width={256} height={520} className="w-full" />
            </div>
            <div className="w-56 rounded-[2.2rem] overflow-hidden shadow-2xl border-[5px] border-gray-900 -translate-x-8 translate-y-10 z-10 opacity-95">
              <Image src="/assets/app-active.png" alt="Active shift" width={224} height={460} className="w-full" />
            </div>
          </div>

          {/* Mobile: single phone */}
          <div className="flex lg:hidden justify-center relative z-10">
            <div className="w-56 rounded-[2.2rem] overflow-hidden shadow-2xl border-[5px] border-gray-900">
              <Image src="/assets/app-offer.png" alt="Job offer" width={224} height={460} className="w-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom half — light gray, provides bg for bottom of phones */}
      <div className="bg-[#F7F7F7] pt-32 lg:pt-40 pb-0" />
    </section>
  );
}
