import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-[#F5EBDB] overflow-hidden pt-[50px]">
      {/* ───────────────────── DESKTOP (untouched) ───────────────────── */}
      <div className="hidden lg:block">
        <div className="relative max-w-7xl mx-auto px-10 h-[540px] pt-[70px]">
          <div className="absolute right-[-370px] top-6 h-full w-[720px] z-0 pointer-events-none select-none">
            <Image
              src="/assets/hero-line-grid.svg"
              alt=""
              fill
              className="object-cover object-left-top"
              aria-hidden="true"
            />
          </div>

          <div className="absolute left-[45px] w-[480px]">
            <h1 className="font-extrabold text-[#000000] text-[clamp(52px,4.22vw,56px)] leading-[1.06] tracking-[-0.02em]">
              The Future Of
              <br />
              Freelancing For
              <br />
              Health Workers
            </h1>
            <p className="mt-5 text-[clamp(14px,1.2vw,17px)] leading-relaxed text-[#000000] max-w-[440px]">
              Connect, match, and thrive with Medics Link, your one-stop
              platform for locum and full-time healthcare job opportunities.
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
            <div className="bg-white shadow-[0_8px_24px_rgba(0,0,0,0.10)] px-5 py-3">
              <div className="flex items-center gap-2">
                <Image
                  src="/assets/icon-briefcase.svg"
                  alt="Brief case icon"
                  width={19}
                  height={19}
                />
                <span className="text-sm font-semibold text-[#000000] whitespace-nowrap">
                  Full-Time Jobs
                </span>
              </div>
            </div>
          </div>

          <div className="absolute left-[687px] top-[100px] z-40">
            <div className="bg-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] px-5 py-3">
              <div className="flex items-center gap-2">
                <Image
                  src="/assets/icon-briefcase.svg"
                  alt="Brief case icon"
                  width={19}
                  height={19}
                />
                <span className="text-sm font-semibold text-[#000000] whitespace-nowrap">
                  Locum Jobs
                </span>
              </div>
            </div>
          </div>

          <div className="absolute right-[70px] top-[162px] z-20 text-left max-[1283px]:hidden">
            <div className="flex justify-end">
              <Image
                src="/assets/icon-briefcase-blue.svg"
                alt="Brief case icon"
                width={36}
                height={36}
              />
            </div>
            <span className="text-[38px] font-bold text-[#000000] leading-none whitespace-nowrap">
              5000+
            </span>
            <p className="mt-1.5 mr-2 text-[13px] text-[#000000] font-medium whitespace-nowrap text-right">
              Job listings
            </p>
          </div>
        </div>

        <div className="relative z-20 bg-[#FFC77D]">
          <div className="max-w-7xl mx-auto px-10 py-[34px]">
            <div className="flex items-center justify-between">
              <div className="flex flex-row items-center">
                <p className="text-[#000000] text-xl whitespace-nowrap">
                  Explore the mobile app
                </p>
                <a
                  href="#"
                  className="ml-6 bg-[#3A8A63] text-white font-semibold px-7 py-3 rounded-[15px] hover:bg-[#2E865E] transition-colors text-sm whitespace-nowrap"
                >
                  Download App
                </a>
              </div>
              <div className="flex flex-row w-[clamp(150px,calc(100vw_-_852px),450px)]">
                <p className="text-[#000000] text-sm max-w-[250px] leading-snug">
                  Building bridges between healthcare professionals and medical
                  facilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ───────────────────── MOBILE ───────────────────── */}
      <div className="sm:hidden">
        <div className="relative px-5 pt-10 pb-0">
          <div className="absolute right-[0] top-70 w-[100%] h-full z-0 pointer-events-none select-none">
            <Image
              src="/assets/hero-line-grid.svg"
              alt=""
              fill
              className="object-cover object-left-top"
              aria-hidden="true"
            />
          </div>

          <h1 className="relative z-10 text-[clamp(1.75rem,8.6vw,2.4rem)] font-bold text-[#000000] leading-[1.1] tracking-tight mb-3 text-center">
            The Future Of Freelancing For Health Workers
          </h1>

          <p className="relative z-10 text-[#000000] text-[clamp(0.8rem,3.6vw,1rem)] leading-relaxed mb-6 text-center">
            Connect, match, and thrive with Medico Link, your innovative
            platform for locum and full-time health work opportunities.
          </p>

          <div className="relative w-full" style={{ height: "380px" }}>
            <div
              className="absolute right-0 top-6"
              style={{ width: "62%", height: "88%" }}
            />

            <div className="absolute top-6 right-13 z-20 bg-white px-4 py-3 shadow-md flex items-center gap-1.5">
              <Image
                src="/assets/icon-briefcase.svg"
                alt="Brief case icon"
                width={19}
                height={19}
              />
              <span className="text-[11px] font-semibold text-[#000000]">
                Full-Time Jobs
              </span>
            </div>

            <div className="absolute z-20 text-right top-[25%] left-[52%]">
              <div className="flex justify-end">
                <Image
                  src="/assets/icon-briefcase-blue.svg"
                  alt="Brief case icon"
                  width={26}
                  height={26}
                />
              </div>
              <span className="text-[22px] font-extrabold text-[#000000] leading-none whitespace-nowrap">
                5000+
              </span>
              <p className="mt-1 text-[11px] text-[#000000] font-medium whitespace-nowrap">
                Job listings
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

            <div className="absolute bottom-[-10] right-14 z-20 bg-white px-4 py-3 shadow-md flex items-center gap-1.5">
              <Image
                src="/assets/icon-briefcase.svg"
                alt="Brief case icon"
                width={19}
                height={19}
              />
              <span className="text-[11px] font-semibold text-[#000000]">
                Locum Jobs
              </span>
            </div>
          </div>
        </div>

        {/* Two-background section: phone straddles the yellow/grey seam */}
        <div className="relative z-10">
          {/* Top yellow band: heading + button */}
          <div className="bg-[#FFC77D] px-5 pt-7 pb-0">
            <p className="font-bold text-[#000000] text-base mb-2 text-center">
              Explore the mobile app
            </p>
            <div className="flex flex-row justify-center items-center">
              <a
                href="#"
                className="inline-block bg-[#3A8A63] text-white font-bold px-6 py-3 rounded-xl text-sm mb-8 mx-auto text-center"
              >
                Download App
              </a>
            </div>
            {/* spacer reserves room for the top half of the phone */}
            <div className="h-[220px]" />
          </div>

          {/* Bottom grey band — phone bottom half overlaps into here */}
          <div className="bg-[#E8E8E8] h-[240px]" />

          {/* Phone, absolutely centered across the color seam, sitting flush at the bottom edge, with shadow */}
          <div className="absolute inset-x-0 bottom-[-40] flex justify-center pointer-events-none">
            <div className="relative overflow-hidden rounded-[28px] shadow-[0_20px_45px_-12px_rgba(0,0,0,0.5)] w-[clamp(200px,56vw,260px)] aspect-[11/21]">
              <Image
                src="/assets/app-detail-2.png"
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
        <div className="absolute w-[420px] right-0 top-[90px] md:top-[110px] h-[532px] z-0 pointer-events-none select-none">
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
              <h1 className="font-extrabold text-[#000000] text-[clamp(2.1rem,5.5vw,2.9rem)] leading-[1.08] tracking-tight">
                The Future Of
                <br />
                Freelancing For
                <br />
                Health Workers
              </h1>
              <p className="mt-4 md:mt-5 text-[clamp(0.85rem,1.7vw,0.95rem)] leading-relaxed text-[#000000] max-w-[280px] md:max-w-[320px]">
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

              <div className="absolute left-[-12px] md:left-[-200px] top-[60%] z-40 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.10)] px-4 md:px-5 py-2.5 md:py-3">
                <div className="flex items-center gap-2">
                  <Image
                    src="/assets/icon-briefcase.svg"
                    alt="Brief case icon"
                    width={19}
                    height={19}
                  />
                  <span className="text-xs md:text-sm font-semibold text-[#000000] whitespace-nowrap">
                    Full-Time Jobs
                  </span>
                </div>
              </div>

              <div className="absolute right-2 md:right-4 top-6 md:top-8 z-40 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] px-4 md:px-5 py-2.5 md:py-3">
                <div className="flex items-center gap-2">
                  <Image
                    src="/assets/icon-briefcase.svg"
                    alt="Brief case icon"
                    width={19}
                    height={19}
                  />
                  <span className="text-xs md:text-sm font-semibold text-[#000000] whitespace-nowrap">
                    Locum Jobs
                  </span>
                </div>
              </div>

              <div className="absolute right-0 md:right-2 top-[38%] z-30 text-right min-[1019px]:hidden">
                <div className="flex justify-end">
                  <Image
                    src="/assets/icon-briefcase-blue.svg"
                    alt="Brief case icon"
                    width={36}
                    height={36}
                  />
                </div>
                <span className="text-[28px] md:text-[34px] font-extrabold text-[#000000] leading-none whitespace-nowrap">
                  5000+
                </span>
                <p className="mt-1 text-[11px] md:text-xs text-[#000000] font-medium whitespace-nowrap">
                  job listings
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* yellow bar */}
        <div className="relative z-10 bg-[#F0C787]">
          <div className="max-w-[560px] mx-auto px-8 md:px-10 py-8 md:py-10 text-center">
            <p className="font-bold text-[#000000] text-lg md:text-xl mb-2">
              Explore the mobile app
            </p>
            <p className="text-[#000000] text-sm md:text-[15px] leading-snug mb-6 mx-auto max-w-[360px]">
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