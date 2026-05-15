import Image from "next/image";

export default function PlatformShowcase() {
  return (
    <section id="solution" className="bg-[#FFC77D] py-16 lg:py-20 px-5 lg:px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      <div className="absolute top-16 left-5 lg:left-16 w-8 h-8 lg:w-10 lg:h-10 rounded-full border-2 border-white/50" />
      <div className="absolute top-16 right-5 lg:right-16 text-white/40 text-3xl font-thin select-none">+</div>

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-10 lg:mb-14">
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

        {/* Mobile: single centered phone / Desktop: 3 phones */}
        <div className="flex lg:hidden justify-center">
          <div className="w-56 rounded-[2.2rem] overflow-hidden shadow-2xl border-[5px] border-gray-900">
            <Image src="/assets/app-offer.png" alt="Job offer" width={224} height={460} className="w-full" />
          </div>
        </div>

        <div className="hidden lg:flex items-end justify-center gap-0">
          <div className="w-52 rounded-[2.2rem] overflow-hidden shadow-2xl border-[5px] border-gray-900 translate-x-6 translate-y-6 z-10 opacity-95">
            <Image src="/assets/app-search.png" alt="Search jobs" width={208} height={430} className="w-full" />
          </div>
          <div className="w-60 rounded-[2.2rem] overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.35)] border-[5px] border-gray-900 z-20 relative">
            <Image src="/assets/app-offer.png" alt="Job offer" width={240} height={500} className="w-full" />
          </div>
          <div className="w-52 rounded-[2.2rem] overflow-hidden shadow-2xl border-[5px] border-gray-900 -translate-x-6 translate-y-6 z-10 opacity-95">
            <Image src="/assets/app-active.png" alt="Active shift" width={208} height={430} className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
