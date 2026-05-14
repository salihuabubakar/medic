import Image from "next/image";

export default function PlatformShowcase() {
  return (
    <section id="solution" className="bg-[#FFC77D] py-20 px-6 relative overflow-hidden">
      {/* Grid line pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Circle accent top-left */}
      <div className="absolute top-16 left-16 w-10 h-10 rounded-full border-2 border-white/50" />
      {/* Plus accent top-right */}
      <div className="absolute top-16 right-16 text-white/40 text-3xl font-thin select-none">+</div>

      <div className="relative max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-white/80 border border-white rounded-full px-4 py-1.5 text-xs text-[#2E865E] font-semibold mb-5 shadow-sm">
            <span className="w-2 h-2 bg-[#87CEEA] rounded-full" />
            Our Solution
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            A Platform That<br />Bridges The Gap
          </h2>
          <p className="text-gray-700 text-sm max-w-lg mx-auto leading-relaxed">
            The easy, transparent fulfillment of your increasingly active medical healthcare offering both locum and full-time opportunities.
          </p>
        </div>

        {/* Three phones — center elevated, sides behind */}
        <div className="flex items-end justify-center gap-0">
          {/* Left phone — shorter, behind */}
          <div className="w-52 rounded-[2.2rem] overflow-hidden shadow-2xl border-[5px] border-gray-900 mb-0 translate-x-6 translate-y-6 z-10 opacity-95">
            <Image src="/assets/app-search.png" alt="Search jobs" width={208} height={430} className="w-full" />
          </div>

          {/* Center phone — tallest, in front */}
          <div className="w-60 rounded-[2.2rem] overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.35)] border-[5px] border-gray-900 z-20 relative">
            <Image src="/assets/app-offer.png" alt="Job offer" width={240} height={500} className="w-full" />
          </div>

          {/* Right phone — shorter, behind */}
          <div className="w-52 rounded-[2.2rem] overflow-hidden shadow-2xl border-[5px] border-gray-900 mb-0 -translate-x-6 translate-y-6 z-10 opacity-95">
            <Image src="/assets/app-active.png" alt="Active shift" width={208} height={430} className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
