import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-[#F5EBDB] pt-20 overflow-hidden">

      {/* ── Mobile: single column / Desktop: side-by-side ── */}
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Headline + subtext — always on top on mobile */}
        <div className="pt-8 pb-4 lg:hidden">
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight mb-4 tracking-tight">
            The Future Of<br />Freelancing For<br />Health Workers
          </h1>
          <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
            Connect, match, and thrive with Medico Link, your innovative platform for locum and full-time health work opportunities.
          </p>
        </div>

        {/* Desktop layout */}
        <div className="hidden lg:flex flex-row items-end gap-0 min-h-[520px]">
          {/* Left: Headline */}
          <div className="flex-1 pb-10 pt-10 z-10 max-w-md">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-[1.05] mb-5 tracking-tight">
              The Future Of<br />Freelancing For<br />Health Workers
            </h1>
            <p className="text-gray-600 text-base leading-relaxed max-w-xs">
              Connect, match, and thrive with Medico Link, your innovative platform for locum and full-time health work opportunities.
            </p>
          </div>

          {/* Center: Phone */}
          <div className="flex-shrink-0 flex flex-col items-center relative z-20 self-end">
            <div className="mb-3 bg-white rounded-full px-4 py-1.5 shadow-md flex items-center gap-2 text-sm font-semibold text-gray-800 self-start ml-6">
              <span className="text-base">🔍</span> Locum Jobs
            </div>
            <div className="absolute bottom-20 -left-10 bg-white rounded-full px-4 py-1.5 shadow-md flex items-center gap-2 text-sm font-medium text-gray-700 z-30">
              <span className="text-base">📋</span> Full-Time Jobs
            </div>
            <Image src="/assets/app-search.png" alt="Medico Link App" width={220} height={460} className="object-contain drop-shadow-2xl" priority />
          </div>

          {/* Right: Blue rect + Doctor */}
          <div className="flex-1 relative flex justify-end items-end self-end">
            <div className="absolute right-0 bottom-0 w-[85%] h-[88%] bg-[#87CEEA] rounded-tl-3xl" />
            <div className="absolute top-8 right-8 z-20 text-right">
              <div className="inline-flex flex-col items-center bg-white/80 backdrop-blur rounded-2xl px-4 py-2 shadow-lg">
                <span className="text-3xl font-extrabold text-gray-900">5000+</span>
                <span className="text-xs text-gray-500 font-medium">job listings</span>
              </div>
              <div className="mt-2 flex justify-center">
                <div className="w-8 h-8 rounded-full bg-[#87CEEA] border-4 border-white shadow-md" />
              </div>
            </div>
            <Image src="/assets/hero-doctor.png" alt="Healthcare professional" width={380} height={480} className="relative z-10 object-contain object-bottom" priority />
          </div>
        </div>

        {/* ── Mobile: doctor block ── */}
        <div className="lg:hidden relative mt-4">
          {/* Blue rectangle behind doctor */}
          <div className="absolute left-0 top-0 w-[55%] h-[85%] bg-[#87CEEA] rounded-2xl" />

          {/* 5000+ badge */}
          <div className="absolute top-4 right-4 z-20 bg-white/90 rounded-xl px-3 py-1.5 shadow-md text-center">
            <p className="text-lg font-extrabold text-gray-900 leading-none">5000+</p>
            <p className="text-[10px] text-gray-500">job listings</p>
          </div>

          {/* Blue dot */}
          <div className="absolute top-4 right-20 z-20 w-6 h-6 rounded-full bg-[#87CEEA] border-4 border-white shadow" />

          {/* Doctor image */}
          <Image
            src="/assets/hero-doctor.png"
            alt="Healthcare professional"
            width={300}
            height={380}
            className="relative z-10 object-contain w-[65%]"
            priority
          />

          {/* Locum Jobs pill — bottom right */}
          <div className="absolute bottom-6 right-2 z-20 bg-white rounded-full px-3 py-1.5 shadow-md flex items-center gap-1.5 text-xs font-semibold text-gray-800">
            <span>📋</span> Full-Time Jobs
          </div>
        </div>
      </div>

      {/* ── Cream bar ── */}
      <div className="bg-[#FFC77D] mt-0 relative">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-5">

          {/* Mobile layout */}
          <div className="lg:hidden">
            <p className="font-bold text-gray-900 text-base mb-3">Explore the mobile app</p>
            <a href="#" className="inline-block bg-[#2E865E] text-white font-bold px-7 py-3 rounded-full text-sm shadow-md mb-4">
              Download App
            </a>
            {/* Phone mockup overflowing below on mobile */}
            <div className="flex justify-center mt-2">
              <div className="w-52 rounded-[2rem] overflow-hidden shadow-2xl border-[5px] border-gray-900">
                <Image src="/assets/app-active.png" alt="App screen" width={208} height={420} className="w-full" />
              </div>
            </div>
          </div>

          {/* Desktop layout */}
          <div className="hidden lg:flex flex-row items-center justify-between gap-4">
            <p className="font-bold text-gray-900 text-lg">Explore the mobile app</p>
            <a href="#" className="bg-[#2E865E] text-white font-bold px-8 py-3 rounded-full hover:bg-[#236B4A] transition-all shadow-md text-sm whitespace-nowrap">
              Download App
            </a>
            <p className="text-gray-800 text-sm max-w-xs text-right leading-snug">
              Hiring or locum? Get matched with qualified professionals and find jobs fast.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
