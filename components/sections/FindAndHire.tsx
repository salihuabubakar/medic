import Image from "next/image";

export default function FindAndHire() {
  return (
    <>
      {/* ─────────────────── MOBILE ONLY ─────────────────── */}
      <section
        id="hire"
        className="relative overflow-hidden bg-[#F5C07A] lg:hidden"
      >
        {/* Left deco line */}
        <div className="absolute left-3 top-0 z-10 h-[62%] w-[34px] pointer-events-none select-none">
          <Image
            src="/assets/deco-line-orange.svg"
            alt=""
            fill
            className="object-cover object-top"
            aria-hidden="true"
          />
        </div>

        {/* Horizontal rule at ~57% */}
        <div className="absolute left-0 right-0 top-[57%] z-10 h-px bg-white pointer-events-none" />

        {/* Right edge circle */}
        <div className="absolute right-0 top-0 z-10 h-[65%] w-[42px] pointer-events-none select-none">
          <Image
            src="/assets/deco-line-white.svg"
            alt=""
            fill
            className="object-cover object-bottom"
            aria-hidden="true"
          />
        </div>

        {/* Text content */}
        <div className="flex flex-col items-center px-6 pt-10 pb-4 text-center">
          <h2 className="mb-5 font-black leading-tight text-gray-900 text-[clamp(2rem,9vw,2.4rem)] tracking-[-0.02em]">
            Find Your Next Job
            <br />
            And Hire
          </h2>

          <p className="mb-7 max-w-[340px] text-base leading-relaxed text-gray-800">
            Sign up today and get your next locum or fulltime job. Sign up as an
            organisation, hire and manage all your staff and scheduling in one
            platform
          </p>

          <a
            href="#"
            className="inline-block w-[72%] rounded-[10px] bg-[#2E6B4F] py-[14px] text-center text-base font-medium text-white no-underline mb-7"
          >
            Download App
          </a>
        </div>

        {/* Image panel */}
        <div className="relative z-[500] mx-4 mb-4 h-[380px] overflow-hidden rounded-[18px] bg-[#3B6E52]">
          <Image
            src="/assets/photo-team.png"
            alt="Healthcare team smiling"
            fill
            className="object-cover object-center"
          />
        </div>
      </section>

      {/* ─────────────────── DESKTOP ONLY ─────────────────── */}
      <section
        id="hire"
        className="hidden bg-[#EDE0CC] py-8 lg:block lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-2xl bg-[#F5C07A]">
            {/* Left deco line */}
            <div className="absolute left-0 top-0 z-10 h-full w-[34px] pointer-events-none select-none sm:left-10 lg:left-5">
              <Image
                src="/assets/deco-line-orange.svg"
                alt=""
                fill
                className="object-cover object-top"
                aria-hidden="true"
              />
            </div>

            {/* ── Bottom grid decoration ── */}
            {/* Horizontal dividing line */}
            <div className="absolute bottom-[60px] left-0 right-0 z-10 h-px bg-white pointer-events-none" />

            {/* Vertical column dividers */}
            <div className="pointer-events-none absolute bottom-0 left-0 z-0 flex h-[60px] w-[56%]">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex-1 border-r border-white" />
              ))}
              <div className="flex-1" />
            </div>

            <div className="relative flex min-h-[360px] flex-row items-stretch">
              <div className="flex flex-1 flex-col justify-center py-14 pl-16 pr-10">
                <h2 className="mb-4 font-black leading-tight text-gray-900 text-[clamp(2rem,3.2vw,2.75rem)] tracking-[-0.02em]">
                  Find Your Next Job
                  <br />
                  Or Professionals
                </h2>

                <p className="mb-7 max-w-[300px] text-sm leading-snug text-gray-800">
                  Sign up today and get your next locum or fulltime job. Sign up
                  as an organization, hire and manage all your staff and
                  scheduling in one platform
                </p>

                <div className="mb-5">
                  <a
                    href="#"
                    className="inline-block rounded-[15px] bg-[#2E865E] px-[22px] py-[9px] text-[0.82rem] font-medium text-white no-underline"
                  >
                    Download App
                  </a>
                </div>
              </div>

              <div className="relative ml-0 z-20 mr-4 mt-4 mb-4 w-[44%] flex-shrink-0 overflow-hidden rounded-[16px] bg-[#3B6E52]">
                <Image
                  src="/assets/photo-team.png"
                  alt="Healthcare team smiling"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}