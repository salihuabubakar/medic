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
            <h1 className="font-extrabold text-[#1A1A1A] text-[clamp(52px,4.22vw,56px)] leading-[1.06] tracking-[-0.02em]">
              The Future Of
              <br />
              Freelancing For
              <br />
              Health Workers
            </h1>
            <p className="mt-5 text-[clamp(14px,1.2vw,17px)] leading-relaxed text-gray-600 max-w-[300px]">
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

          <div className="absolute left-[505px] top-[clamp(215px,calc(215px_+_0.55_*_(1108px_-_100vw)),265px)] z-30">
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

          <div className="absolute right-[70px] top-[162px] z-20 text-left max-[1283px]:hidden">
            <div className="w-7 h-7 rounded-full bg-[#15A1FC] border-[3px] border-none shadow-md mb-2 ml-22 text-white text-center">
              1
            </div>
            <span className="text-[38px] font-extrabold text-[#1A1A1A] leading-none whitespace-nowrap">
              5000+
            </span>
            <p className="mt-1.5 text-[13px] text-gray-500 font-medium pl-1 whitespace-nowrap">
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
              <p className="text-gray-800 text-sm max-w-[clamp(180px,calc(100vw_-_840px),450px)] leading-snug">
                Hiring or locum? Get matched with qualified professionals and
                find jobs fast.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ───────────────────── MOBILE (untouched) ───────────────────── */}
      <div className="sm:hidden">
        <div className="relative px-5 pt-10 pb-0">
          <div className="absolute right-6 top-75 w-[70%] h-[330px] z-0 pointer-events-none select-none">
            <Image
              src="/assets/hero-line-grid.svg"
              alt=""
              fill
              className="object-cover object-left-top"
              aria-hidden="true"
            />
          </div>

          <h1 className="relative z-10 text-[clamp(1.75rem,8.6vw,2.4rem)] font-extrabold text-[#1A1A1A] leading-[1.1] tracking-tight mb-3 text-center">
            The Future Of Freelancing For Health Workers
          </h1>

          <p className="relative z-10 text-gray-600 text-[clamp(0.8rem,3.6vw,1rem)] leading-relaxed mb-6 text-center">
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

            <div className="absolute z-20 text-right top-[28%] left-[56%]">
              <div className="w-5 h-5 rounded-full bg-[#15A1FC] text-white text-[10px] flex items-center justify-center ml-auto mb-1">
                1
              </div>
              <span className="text-[22px] font-extrabold text-[#1A1A1A] leading-none whitespace-nowrap">
                5000+
              </span>
              <p className="mt-1 text-[11px] text-gray-500 font-medium whitespace-nowrap">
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

        <div className="relative z-10 bg-[#F0C787] px-5 pt-7 pb-0 overflow-hidde">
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
            <div className="relative rounded-[2.4rem] overflow-hidden border-[5px] border-gray-900 shadow-2xl w-[clamp(200px,56vw,260px)] aspect-[11/21]">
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

      {/* ───────────────────── TABLET / BIG PHONE (640–1023px) ───────────────────── */}
      <div className="hidden sm:block lg:hidden">
        <div className="absolute right-0 top-[90px] md:top-[110px] h-[532px] w-[clamp(200px,28vw,340px)] z-0 pointer-events-none select-none">
          <Image
            src="/assets/hero-line-grid.svg"
            alt=""
            fill
            className="object-cover object-right-top"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[960px] mx-auto px-8 md:px-10 pt-8 pb-0 md:pt-10">
          <div className="flex items-start gap-6 md:gap-10">
            <div className="flex-1 max-w-[300px] md:max-w-[380px] relative z-10 pt-8 md:pt-12">
              <h1 className="font-extrabold text-[#1A1A1A] text-[clamp(2.1rem,5.5vw,2.9rem)] leading-[1.08] tracking-tight">
                The Future Of
                <br />
                Freelancing For
                <br />
                Health Workers
              </h1>
              <p className="mt-4 md:mt-5 text-[clamp(0.85rem,1.7vw,0.95rem)] leading-relaxed text-gray-600 max-w-[280px] md:max-w-[320px]">
                Connect, match, and thrive with Medico Link, your innovative
                platform for locum and full-time health work opportunities.
              </p>
            </div>

            {/* RIGHT — visual stack (gridline now lives at section level) */}
            <div className="relative flex-1 h-[540px]">
              {/* doctor — fixed at desktop size */}
              <div className="absolute left-0 md:left-2 bottom-0 z-10">
                <Image
                  src="/assets/hero-doctor.svg"
                  alt="Healthcare professional"
                  width={348}
                  height={528}
                  priority
                />
              </div>

              <div className="absolute left-[-12px] md:left-[-8px] top-[60%] z-40 bg-white rounded shadow-[0_8px_24px_rgba(0,0,0,0.10)] px-4 md:px-5 py-2.5 md:py-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm">📋</span>
                  <span className="text-xs md:text-sm font-semibold text-gray-900 whitespace-nowrap">
                    Full-Time Jobs
                  </span>
                </div>
              </div>

              <div className="absolute right-2 md:right-4 top-6 md:top-8 z-40 bg-white rounded shadow-[0_8px_24px_rgba(0,0,0,0.12)] px-4 md:px-5 py-2.5 md:py-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm">🔍</span>
                  <span className="text-xs md:text-sm font-semibold text-gray-900 whitespace-nowrap">
                    Locum Jobs
                  </span>
                </div>
              </div>

              <div className="absolute right-0 md:right-2 top-[38%] z-30 text-right min-[1019px]:hidden">
                <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#15A1FC] text-white text-xs md:text-sm flex items-center justify-center ml-auto mb-1.5">
                  1
                </div>
                <span className="text-[28px] md:text-[34px] font-extrabold text-[#1A1A1A] leading-none whitespace-nowrap">
                  5000+
                </span>
                <p className="mt-1 text-[11px] md:text-xs text-gray-500 font-medium whitespace-nowrap">
                  job listings
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* yellow bar */}
        <div className="relative z-10 bg-[#F0C787]">
          <div className="max-w-[560px] mx-auto px-8 md:px-10 py-8 md:py-10 text-center">
            <p className="font-bold text-[#1A1A1A] text-lg md:text-xl mb-2">
              Explore the mobile app
            </p>
            <p className="text-gray-800 text-sm md:text-[15px] leading-snug mb-6 mx-auto max-w-[360px]">
              Hiring or locum? Get matched with qualified professionals and find
              jobs fast.
            </p>
            <a
              href="#"
              className="inline-block bg-[#3A8A63] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#2E865E] transition-colors text-sm"
            >
              Download App
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
