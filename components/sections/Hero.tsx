import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-[#F3EAD9] overflow-hidden pt-[50px]">
      {/* ───────────────────── DESKTOP (untouched) ───────────────────── */}
      <div className="hidden lg:block">
        <div className="relative max-w-7xl mx-auto px-10 h-[540px] pt-[70px]">
          <div className="absolute right-[-43] top-0 h-full w-[420px] z-0 pointer-events-none select-none">
            <Image
              src="/assets/hero-line-grid.svg"
              alt=""
              fill
              className="object-cover object-left-top"
              aria-hidden="true"
            />
          </div>

          <div className="absolute left-[45px] w-[480px]">
            <h1 className="font-extrabold text-[#1A1A1A] text-[52px] xl:text-[54px] leading-[1.06] tracking-[-0.02em]">
              The Future Of
              <br />
              Freelancing For
              <br />
              Health Workers
            </h1>
            <p className="mt-5 text-[15px] leading-relaxed text-gray-600 max-w-[300px]">
              Connect, match, and thrive with Medico Link, your innovative
              platform for locum and full-time health work opportunities.
            </p>
          </div>

          <div className="absolute left-[788px] bottom-0 z-10">
            <Image
              src="/assets/hero-doctor.svg"
              alt="Healthcare professional"
              width={348}
              height={528}
              className="object-contain object-bottom"
              priority
            />
          </div>

          <div className="absolute left-[505px] top-[215px] z-30">
            <div className="shadow-[-30px_0_30px_-10px_rgba(0,0,0,0.45)] rounded-[40px]">
              <Image
                src="/assets/phone-mockup.svg"
                alt="Medico Link App"
                width={252}
                height={522}
                priority
              />
            </div>
          </div>

          <div className="absolute left-[325px] top-[452px] z-40">
            <div className="bg-white rounded shadow-[0_8px_24px_rgba(0,0,0,0.10)] px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="text-sm">📋</span>
                <span className="text-sm font-semibold text-gray-900 whitespace-nowrap">
                  Full-Time Jobs
                </span>
              </div>
            </div>
          </div>

          <div className="absolute left-[687px] top-[100px] z-40">
            <div className="bg-white rounded shadow-[0_8px_24px_rgba(0,0,0,0.12)] px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="text-sm">🔍</span>
                <span className="text-sm font-semibold text-gray-900 whitespace-nowrap">
                  Locum Jobs
                </span>
              </div>
            </div>
          </div>

          <div className="absolute left-[1090px] top-[162px] z-20">
            <div className="w-7 h-7 rounded-full bg-[#15A1FC] border-[3px] border-none shadow-md mb-2 ml-22 text-white text-center">
              1
            </div>
            <span className="text-[38px] font-extrabold text-[#1A1A1A] leading-none">
              5000+
            </span>
            <p className="mt-1.5 text-[13px] text-gray-500 font-medium pl-1">
              job listings
            </p>
          </div>
        </div>

        <div className="relative z-20 bg-[#F0C787]">
          <div className="max-w-7xl mx-auto px-10 py-[34px]">
            <div className="flex items-center">
              <p className="font-bold text-[#1A1A1A] text-xl whitespace-nowrap">
                Explore the mobile app
              </p>
              <a
                href="#"
                className="ml-6 bg-[#3A8A63] text-white font-semibold px-7 py-3 rounded-xl hover:bg-[#2E865E] transition-colors text-sm whitespace-nowrap"
              >
                Download App
              </a>
              <div className="flex-1" />
              <p className="text-gray-800 text-sm max-w-[450px] leading-snug">
                Hiring or locum? Get matched with qualified professionals and
                find jobs fast.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ───────────────────── MOBILE ───────────────────── */}
      <div className="lg:hidden">
        <div className="relative px-5 pt-10 pb-0">
          <div className="absolute right-20 top-70 w-[55%] h-[350px] z-0 pointer-events-none select-none">
            <Image
              src="/assets/hero-line-grid.svg"
              alt=""
              fill
              className="object-cover object-left-top"
              aria-hidden="true"
            />
          </div>

          <h1 className="relative z-10 text-[2.1rem] font-extrabold text-[#1A1A1A] leading-[1.1] tracking-tight mb-3 text-center">
            The Future Of
            Freelancing For
            Health Workers
          </h1>

          <p className="relative z-10 text-gray-600 text-sm leading-relaxed mb-6 text-center">
            Connect, match, and thrive with Medico Link, your innovative
            platform for locum and full-time health work opportunities.
          </p>

          <div className="relative w-full" style={{ height: "380px" }}>
            <div
              className="absolute right-0 top-6"
              style={{ width: "62%", height: "88%" }}
            />

            <div className="absolute top-3 right-3 z-20 bg-white rounded px-4 py-3 shadow-md flex items-center gap-1.5">
              <span className="text-xs">📋</span>
              <span className="text-[11px] font-semibold text-gray-800">
                Full-Time Jobs
              </span>
            </div>

            <div className="absolute z-20 text-right" style={{ top: "28%", left: "150px" }}>
            <div className="w-4 h-4 rounded-full bg-[#15A1FC] border-[3px] border-none text-white flex items-center justify-center ml-auto mb-1">
              1
            </div>
            <span className="text-medium font-extrabold text-[#1A1A1A] leading-none">
              5000+
            </span>
            <p className="mt-1.5 text-medium text-gray-500 font-medium pl-1">
              job listings
            </p>
          </div>

            <div
              className="absolute left-[-70] bottom-0 z-10"
              style={{ width: "72%", height: "100%" }}
            >
              <Image
                src="/assets/hero-doctor.svg"
                alt="Healthcare professional"
                fill
                className="object-contain object-bottom"
                priority
              />
            </div>

            <div className="absolute bottom-[-10] right-14 z-20 bg-white rounded px-4 py-3 shadow-md flex items-center gap-1.5">
              <span className="text-xs">🔍</span>
              <span className="text-[11px] font-semibold text-gray-800">
                Locum Jobs
              </span>
            </div>
          </div>
        </div>

        <div className="bg-[#F0C787] px-5 pt-7 pb-0 overflow-hidde">
          <p className="font-bold text-[#1A1A1A] text-base mb-1 text-center">
            Explore the mobile app
          </p>
          <p className="text-gray-700 text-sm leading-snug mb-5 text-center">
            Hiring or locum? Get matched with qualified professionals and find
            jobs fast.
          </p>
          <div className="flex flex-row justify-center items-center">
            <a
              href="#"
              className="inline-block bg-[#3A8A63] text-white font-bold px-6 py-3 rounded-xl text-sm mb-8 mx-auto text-center"
            >
              Download App
            </a>
          </div>

          <div className="flex justify-center">
            <div
              className="relative rounded-[2.4rem] overflow-hidden border-[5px] border-gray-900 shadow-2xl"
              style={{ width: "220px", height: "420px" }}
            >
              <Image
                src="/assets/app-active.png"
                alt="App screen"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}