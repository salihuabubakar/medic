import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-[#F5EBDB] pt-20 overflow-visible">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* ── Desktop layout ── */}
        <div className="hidden lg:flex flex-row items-end gap-0 relative">

          {/* Left: Headline + subtext */}
          <div className="flex-1 pb-0 pt-10 z-10 max-w-md">
            <h1 className="text-5xl xl:text-6xl font-extrabold text-gray-900 leading-[1.05] mb-5 tracking-tight">
              The Future Of<br />Freelancing For<br />Health Workers
            </h1>
            <p className="text-gray-600 text-sm leading-relaxed max-w-xs mb-8">
              Connect, match, and thrive with Medico Link, your innovative platform for locum and full-time health work opportunities.
            </p>
            {/* Full-Time Jobs pill on desktop */}
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-md text-sm font-semibold text-gray-800">
              <span>📋</span> Full-Time Jobs
            </div>
          </div>

          {/* Center: Phone — overlaps cream bar below */}
          <div className="flex-shrink-0 flex flex-col items-center relative z-30 self-end -mb-16">
            {/* Locum Jobs pill */}
            <div className="mb-3 bg-white rounded-full px-4 py-1.5 shadow-md flex items-center gap-2 text-sm font-semibold text-gray-800 self-start ml-4">
              <span>🔍</span> Locum Jobs
            </div>
            <Image
              src="/assets/app-search.png"
              alt="Medico Link App"
              width={240}
              height={500}
              className="object-contain drop-shadow-2xl"
              priority
            />
          </div>

          {/* Right: Blue rect + Doctor */}
          <div className="flex-1 relative flex justify-end items-end self-end">
            {/* Blue rectangle */}
            <div className="absolute right-0 bottom-0 w-[80%] h-[92%] bg-[#87CEEA] rounded-tl-3xl" />

            {/* 5000+ badge — outside/above blue rect, top right */}
            <div className="absolute top-6 right-0 z-20 text-right pr-2">
              <div className="inline-flex flex-col items-end">
                <div className="w-7 h-7 rounded-full bg-[#87CEEA] border-4 border-white shadow-md mb-1 self-end" />
                <div className="bg-transparent">
                  <span className="text-4xl font-extrabold text-gray-900 leading-none">5000+</span>
                  <p className="text-xs text-gray-600 font-medium">job listings</p>
                </div>
              </div>
            </div>

            {/* Doctor — larger, cropped at waist */}
            <Image
              src="/assets/hero-doctor.png"
              alt="Healthcare professional"
              width={420}
              height={520}
              className="relative z-10 object-cover object-top w-[75%]"
              priority
            />
          </div>
        </div>

        {/* ── Mobile layout ── */}
        <div className="lg:hidden pt-6 pb-0">
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight mb-4 tracking-tight">
            The Future Of<br />Freelancing For<br />Health Workers
          </h1>
          <p className="text-gray-600 text-sm leading-relaxed max-w-xs mb-6">
            Connect, match, and thrive with Medico Link, your innovative platform for locum and full-time health work opportunities.
          </p>

          {/* Doctor + blue rect */}
          <div className="relative mt-4">
            <div className="absolute left-0 top-0 w-[55%] h-[88%] bg-[#87CEEA] rounded-2xl" />
            <div className="absolute top-4 right-2 z-20 text-right">
              <div className="w-5 h-5 rounded-full bg-[#87CEEA] border-4 border-white shadow mb-1 ml-auto" />
              <span className="text-2xl font-extrabold text-gray-900 leading-none">5000+</span>
              <p className="text-[10px] text-gray-500">job listings</p>
            </div>
            <Image src="/assets/hero-doctor.png" alt="Healthcare professional" width={280} height={360} className="relative z-10 object-contain w-[60%]" priority />
            <div className="absolute bottom-4 right-2 z-20 bg-white rounded-full px-3 py-1.5 shadow-md flex items-center gap-1.5 text-xs font-semibold text-gray-800">
              <span>🔍</span> Locum Jobs
            </div>
          </div>
        </div>
      </div>

      {/* ── Cream bar — thicker, phone overlaps it on desktop ── */}
      <div className="bg-[#FFC77D] mt-0 relative z-20">
        {/* Desktop */}
        <div className="hidden lg:block max-w-7xl mx-auto px-5 lg:px-10 py-8">
          <div className="flex items-center justify-between gap-6">
            <p className="font-bold text-gray-900 text-xl whitespace-nowrap">Explore the mobile app</p>
            <a href="#" className="bg-[#2E865E] text-white font-bold px-8 py-3.5 rounded-full hover:bg-[#236B4A] transition-all shadow-md text-sm whitespace-nowrap">
              Download App
            </a>
            <p className="text-gray-800 text-sm max-w-xs text-right leading-snug">
              Hiring or locum? Get matched with qualified professionals and find jobs fast.
            </p>
          </div>
        </div>

        {/* Mobile */}
        <div className="lg:hidden px-5 py-6">
          <div className="flex items-center gap-4 mb-5">
            <p className="font-bold text-gray-900 text-base">Explore the mobile app</p>
            <a href="#" className="bg-[#2E865E] text-white font-bold px-5 py-2.5 rounded-full text-sm shadow-md whitespace-nowrap">
              Download App
            </a>
          </div>
          {/* Phone overlapping on mobile */}
          <div className="flex justify-center -mb-8 relative z-30">
            <div className="w-48 rounded-[2rem] overflow-hidden shadow-2xl border-[4px] border-gray-900">
              <Image src="/assets/app-active.png" alt="App screen" width={192} height={400} className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
