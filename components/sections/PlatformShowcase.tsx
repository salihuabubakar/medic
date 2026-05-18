"use client";

import Image from "next/image";
import { useState, useRef, useCallback, useEffect } from "react";

export default function PlatformHero() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const containerWidth = el.clientWidth;
    const scrollLeft = el.scrollLeft;
    const slides = el.children;

    let closestIndex = 0;
    let minDistance = Infinity;

    for (let i = 0; i < slides.length; i++) {
      const slide = slides[i] as HTMLElement;
      const slideLeft = slide.offsetLeft;
      const slideWidth = slide.offsetWidth;
      const slideCenter = slideLeft + slideWidth / 2;
      const containerCenter = scrollLeft + containerWidth / 2;
      const distance = Math.abs(slideCenter - containerCenter);

      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = i;
      }
    }

    setActiveIndex(closestIndex);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial check
    return () => el.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <section id="solution" className="relative">
      {/* ── Two stacked backgrounds ── */}
      <div className="absolute inset-x-0 top-0 h-[62%] bg-[#FFC77D] z-0" />
      <div className="absolute inset-x-0 top-[62%] bottom-0 bg-[#F5F5F4] z-0" />

      {/* subtle top highlight on the amber */}
      <div
        className="absolute inset-x-0 top-0 h-32 pointer-events-none z-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 100%)",
        }}
      />

      {/* faint grid on the amber portion */}
      <div
        className="absolute inset-x-0 top-0 h-[62%] opacity-[0.12] pointer-events-none z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.55) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="absolute left-4 sm:left-5 lg:left-16 top-0 h-[62%] w-[64px] z-10 pointer-events-none select-none">
        <Image
          src="/assets/deco-line-orange.svg"
          alt=""
          fill
          className="object-cover object-top"
          aria-hidden="true"
        />
      </div>

      <div className="absolute right-8 sm:right-14 md:right-20 lg:right-24 top-0 h-[62%] w-[42px] z-10 pointer-events-none select-none">
        <Image
          src="/assets/deco-line-white.svg"
          alt=""
          fill
          className="object-cover object-bottom"
          aria-hidden="true"
        />
      </div>

      {/* Horizontal line running across, sitting on the seam */}
      <div
        className="absolute left-0 right-0 h-[2px] bg-white/80 z-10 pointer-events-none"
        style={{ top: "62%", transform: "translateY(-50%)" }}
      />

      {/* ───── Content ───── */}
      <div className="relative z-20 pt-16 lg:pt-20">
        <div className="max-w-6xl mx-auto px-5 lg:px-6">
          <div className="text-center mb-12 lg:mb-14">
            <div className="inline-flex items-center gap-2 bg-[#F5EBDB] rounded-full px-5 py-2.5 text-[#000000] text-sm border-none mb-5">
              <span className="w-[16px] h-[16px] bg-[#16A1FD] rounded-full animate-pulse" />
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

          {/* Desktop: three phones straddling the seam */}
          <div className="hidden lg:flex items-end justify-center gap-9 relative z-20">
            <div className="w-[218px] overflow-hidden">
              <Image
                src="/assets/phone3.png"
                alt="Search jobs"
                width={218}
                height={448}
                className="w-full block"
              />
            </div>

            <div className="rounded-[2.5rem] shadow-[0_36px_80px_rgba(0,0,0,0.32)]">
              <div className="w-[246px] overflow-hidden">
                <Image
                  src="/assets/phone2.png"
                  alt="Job offer"
                  width={246}
                  height={512}
                  className="w-full block"
                  priority
                />
              </div>
            </div>

            <div className="w-[218px] overflow-hidden">
              <Image
                src="/assets/phone1.png"
                alt="Active shift"
                width={218}
                height={448}
                className="w-full block"
              />
            </div>
          </div>

          {/* Tablet: three phones scaled down */}
          <div className="hidden sm:flex lg:hidden items-end justify-center gap-3 md:gap-5 relative z-20">
            <div className="w-[clamp(140px,22vw,210px)] overflow-hidden">
              <Image
                src="/assets/phone3.png"
                alt="Search jobs"
                width={218}
                height={448}
                className="w-full block"
              />
            </div>

            <div className="rounded-[2.5rem] shadow-[0_28px_60px_rgba(0,0,0,0.28)]">
              <div className="w-[clamp(160px,25vw,236px)] overflow-hidden">
                <Image
                  src="/assets/phone2.png"
                  alt="Job offer"
                  width={246}
                  height={512}
                  className="w-full block"
                  priority
                />
              </div>
            </div>

            <div className="w-[clamp(140px,22vw,210px)] overflow-hidden">
              <Image
                src="/assets/phone1.png"
                alt="Active shift"
                width={218}
                height={448}
                className="w-full block"
              />
            </div>
          </div>
        </div>

        {/* Mobile: full‑width smart carousel */}
        <div className="flex sm:hidden relative z-20 mt-6">
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-pl-5 pl-5 pr-0 pb-6 [-ms-overflow-style:none] [scrollbar-width:none] w-full"
          >
            {/* Slide 1 */}
            <div
              className={`snap-center flex-shrink-0 w-[70%] transition-transform duration-300 ${
                activeIndex === 0 ? "scale-100" : "scale-[0.85]"
              }`}
            >
              <div className="overflow-hidden">
                <Image
                  src="/assets/phone3.png"
                  alt="Search jobs"
                  width={224}
                  height={466}
                  className="w-full block"
                />
              </div>
            </div>

            {/* Slide 2 */}
            <div
              className={`snap-center flex-shrink-0 w-[70%] transition-transform duration-300 ${
                activeIndex === 1 ? "scale-100" : "scale-[0.85]"
              }`}
            >
              <div className="overflow-hidden">
                <Image
                  src="/assets/phone2.png"
                  alt="Job offer"
                  width={224}
                  height={466}
                  className="w-full block"
                  priority
                />
              </div>
            </div>

            {/* Slide 3 */}
            <div
              className={`snap-center flex-shrink-0 w-[70%] transition-transform duration-300 ${
                activeIndex === 2 ? "scale-100" : "scale-[0.85]"
              }`}
            >
              <div className="overflow-hidden">
                <Image
                  src="/assets/phone1.png"
                  alt="Active shift"
                  width={224}
                  height={466}
                  className="w-full block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}