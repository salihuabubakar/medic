import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-[#F5EBDB] pt-24 overflow-hidden">
      {/* ── Top part ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-end gap-0 min-h-[520px]">

          {/* ── Left: Headline + subtext ── */}
          <div className="flex-1 pb-10 pt-10 z-10 max-w-md">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-[1.05] mb-5 tracking-tight">
              The Future Of<br />
              Freelancing For<br />
              Health Workers
            </h1>
            <p className="text-gray-600 text-base leading-relaxed mb-0 max-w-xs">
              Connect, match, and thrive with Medico Link, your innovative platform for locum and full-time health work opportunities.
            </p>
          </div>

          {/* ── Center: Phone mockup ── */}
          <div className="flex-shrink-0 flex flex-col items-center relative z-20 self-end">
            {/* Locum Jobs pill above phone */}
            <div className="mb-3 bg-white rounded-full px-4 py-1.5 shadow-md flex items-center gap-2 text-sm font-semibold text-gray-800 self-start ml-6">
              <span className="text-base">🔍</span> Locum Jobs
            </div>

            {/* Full-Time Jobs pill floating bottom-left */}
            <div className="absolute bottom-20 -left-10 bg-white rounded-full px-4 py-1.5 shadow-md flex items-center gap-2 text-sm font-medium text-gray-700 z-30">
              <span className="text-base">📋</span> Full-Time Jobs
            </div>

            <Image
              src="/assets/app-search.png"
              alt="Medico Link App"
              width={220}
              height={460}
              className="object-contain drop-shadow-2xl"
              priority
            />
          </div>

          {/* ── Right: Blue rect + Doctor ── */}
          <div className="flex-1 relative flex justify-end items-end self-end">
            {/* Blue background rectangle */}
            <div className="absolute right-0 bottom-0 w-[85%] h-[88%] bg-[#87CEEA] rounded-tl-3xl" />

            {/* 5000+ badge */}
            <div className="absolute top-8 right-8 z-20 text-right">
              <div className="inline-flex flex-col items-center bg-white/80 backdrop-blur rounded-2xl px-4 py-2 shadow-lg">
                <span className="text-3xl font-extrabold text-gray-900">5000+</span>
                <span className="text-xs text-gray-500 font-medium">job listings</span>
              </div>
              {/* Blue dot accent */}
              <div className="mt-2 flex justify-center">
                <div className="w-8 h-8 rounded-full bg-[#87CEEA] border-4 border-white shadow-md" />
              </div>
            </div>

            {/* Doctor image */}
            <Image
              src="/assets/hero-doctor.png"
              alt="Healthcare professional"
              width={380}
              height={480}
              className="relative z-10 object-contain object-bottom"
              priority
            />
          </div>
        </div>
      </div>

      {/* ── Cream bottom bar ── */}
      <div className="bg-[#FFC77D] mt-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left */}
          <div>
            <p className="font-bold text-gray-900 text-lg">Explore the mobile app</p>
          </div>
          {/* Center CTA */}
          <a
            href="#"
            className="bg-[#2E865E] text-white font-bold px-8 py-3 rounded-full hover:bg-[#236B4A] transition-all shadow-md hover:-translate-y-0.5 text-sm whitespace-nowrap"
          >
            Download App
          </a>
          {/* Right */}
          <p className="text-gray-800 text-sm max-w-xs text-center md:text-right leading-snug">
            Hiring or locum? Get matched with qualified professionals and find jobs fast.
          </p>
        </div>
      </div>
    </section>
  );
}
