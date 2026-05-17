import Image from "next/image";

export default function PlatformHero() {
  return (
    <section
      id="solution"
      className="relative"
      style={{
        background:
          "linear-gradient(to bottom, #F0C787 0%, #F0C787 60%, #F5F5F4 60%, #F5F5F4 100%)",
      }}
    >
      {/* very subtle top highlight — matches the faint lighter band measured at the top edge */}
      <div
        className="absolute inset-x-0 top-0 h-32 pointer-events-none z-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 100%)",
        }}
      />

      {/* faint grid on the amber portion — measured as only a few RGB points off base, so kept very low */}
      <div
        className="absolute inset-x-0 top-0 h-[60%] opacity-[0.12] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.55) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* decorative accents */}
      <div className="absolute top-[150px] left-6 sm:left-10 lg:left-16 w-7 h-7 lg:w-9 lg:h-9 rounded-full border-2 border-white/70 z-10" />

      {/* horizontal line */}
      <div
        className="absolute left-0 right-0 h-[2px] bg-white/80 z-10"
        style={{
          top: "55%",
          transform: "translateY(-50%)",
        }}
      />

      {/* vertical line */}
      <div
        className="
    absolute top-0 bottom-[40%] w-[2px] bg-white/80 z-10
    right-8
    sm:right-14
    md:right-20
    lg:right-24
  "
      />

      {/* connection dot */}
      <div
        className="
    absolute w-3.5 h-3.5 lg:w-4 lg:h-4 rounded-full bg-white z-20
    right-8
    sm:right-14
    md:right-20
    lg:right-24
  "
        style={{
          top: "55%",
          transform: "translate(50%, -50%)",
        }}
      />

      <div className="relative z-10 pt-16 lg:pt-20">
        <div className="max-w-6xl mx-auto px-5 lg:px-6">
          <div className="text-center mb-12 lg:mb-14">
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-1.5 text-xs text-gray-800 font-semibold mb-5 shadow-sm">
              <span className="w-2 h-2 bg-[#5A9BD4] rounded-full" />
              Our Solution
            </div>
            <h2 className="text-3xl lg:text-[48px] font-extrabold text-[#1A1A1A] leading-[1.1] tracking-tight mb-4">
              A Platform That
              <br />
              Bridges The Gap
            </h2>
            <p className="text-gray-700 text-sm lg:text-[15px] max-w-xs lg:max-w-[480px] mx-auto leading-relaxed">
              The easy, transparent fulfilment of staffing for healthcare
              facilities, offering both locum and full-time opportunities.
            </p>
          </div>

          {/* Desktop: three phones at full size (unchanged) */}
          <div className="hidden lg:flex items-end justify-center gap-9 relative z-10">
            <div className="w-[218px] rounded-[2.2rem] overflow-hidden border-[5px] border-gray-900">
              <Image
                src="/assets/app-search.png"
                alt="Search jobs"
                width={218}
                height={448}
                className="w-full block"
              />
            </div>

            <div className="rounded-[2.5rem] shadow-[0_36px_80px_rgba(0,0,0,0.32)]">
              <div className="w-[246px] rounded-[2.5rem] overflow-hidden border-[5px] border-gray-900">
                <Image
                  src="/assets/app-offer.png"
                  alt="Job offer"
                  width={246}
                  height={512}
                  className="w-full block"
                  priority
                />
              </div>
            </div>

            <div className="w-[218px] rounded-[2.2rem] overflow-hidden border-[5px] border-gray-900">
              <Image
                src="/assets/app-active.png"
                alt="Active shift"
                width={218}
                height={448}
                className="w-full block"
              />
            </div>
          </div>

          {/* Tablet: three phones, scaled down responsively */}
          <div className="hidden sm:flex lg:hidden items-end justify-center gap-3 md:gap-5 relative z-10">
            <div className="w-[clamp(140px,22vw,210px)] rounded-[2.2rem] overflow-hidden border-[5px] border-gray-900">
              <Image
                src="/assets/app-search.png"
                alt="Search jobs"
                width={218}
                height={448}
                className="w-full block"
              />
            </div>

            <div className="rounded-[2.5rem] shadow-[0_28px_60px_rgba(0,0,0,0.28)]">
              <div className="w-[clamp(160px,25vw,236px)] rounded-[2.5rem] overflow-hidden border-[5px] border-gray-900">
                <Image
                  src="/assets/app-offer.png"
                  alt="Job offer"
                  width={246}
                  height={512}
                  className="w-full block"
                  priority
                />
              </div>
            </div>

            <div className="w-[clamp(140px,22vw,210px)] rounded-[2.2rem] overflow-hidden border-[5px] border-gray-900">
              <Image
                src="/assets/app-active.png"
                alt="Active shift"
                width={218}
                height={448}
                className="w-full block"
              />
            </div>
          </div>

          {/* Mobile: single phone (unchanged) */}
          <div className="flex sm:hidden justify-center relative z-10">
            <div className="w-56 rounded-[2.2rem] overflow-hidden border-[5px] border-gray-900 shadow-2xl">
              <Image
                src="/assets/app-offer.png"
                alt="Job offer"
                width={224}
                height={466}
                className="w-full block"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
