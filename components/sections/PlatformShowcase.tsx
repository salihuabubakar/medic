import Image from "next/image";

export default function PlatformShowcase() {
  return (
    <section id="solution" className="relative">

      {/* Top half — cream */}
      <div className="bg-[#FFC77D] relative overflow-hidden pt-16 lg:pt-20 pb-48 lg:pb-56 px-5 lg:px-6">
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        {/* Circle accent top-left */}
        <div className="absolute top-14 left-10 w-9 h-9 rounded-full border-2 border-white/60" />
        {/* Plus accent top-right */}
        <div className="absolute top-14 right-10 text-white/50 text-4xl font-extralight select-none leading-none">+</div>

        <div className="relative max-w-6xl mx-auto text-center">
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
      </div>

      {/* Bottom half — light gray */}
      <div className="bg-[#F7F7F7] pb-10 lg:pb-16" />

      {/* Phones — absolutely centered across the split */}
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center px-5 lg:px-6 pb-6 lg:pb-10">
        <div className="flex items-end justify-center gap-0 w-full max-w-4xl mx-auto">

          {/* Left phone */}
          <div className="hidden lg:block w-52 xl:w-56 rounded-[2.4rem] overflow-hidden border-[6px] border-gray-900 shadow-2xl translate-x-4 translate-y-5 z-10">
            <Image src="/assets/app-search.png" alt="Search jobs" width={224} height={460} className="w-full" />
          </div>

          {/* Center phone — tallest */}
          <div className="w-56 lg:w-64 xl:w-72 rounded-[2.4rem] overflow-hidden border-[6px] border-gray-900 shadow-[0_40px_80px_rgba(0,0,0,0.3)] z-20 relative">
            <Image src="/assets/app-offer.png" alt="Job offer" width={288} height={580} className="w-full" />
          </div>

          {/* Right phone */}
          <div className="hidden lg:block w-52 xl:w-56 rounded-[2.4rem] overflow-hidden border-[6px] border-gray-900 shadow-2xl -translate-x-4 translate-y-5 z-10">
            <Image src="/assets/app-active.png" alt="Active shift" width={224} height={460} className="w-full" />
          </div>

        </div>
      </div>
    </section>
  );
}
