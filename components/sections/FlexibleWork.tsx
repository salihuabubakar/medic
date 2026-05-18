import LocumFlow from "./LocumFlow";

export default function FlexibleWork() {
  return (
    <section className="bg-[#F5F5F4] pt-16 lg:pt-20 px-5 lg:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* ── Header ── */}
        <div className="text-center mb-12 lg:mb-14">
          <div className="inline-flex items-center gap-2 bg-[#F5EBDB] rounded-full px-[20] py-[15] text-sm text-[#000000] border-none mb-5">
            <span className="w-[16px] h-[16px] bg-[#16A1FD] rounded-full animate-pulse" />
            What is Locum?
          </div>

          <h2 className="text-3xl lg:text-[46px] font-extrabold text-[#1A1A1A] leading-[1.12] tracking-tight mb-4">
            Flexible Shift Work For
            <br className="hidden lg:block" />
            Healthcare Professionals
          </h2>

          <p className="text-[#1F1F1F] text-sm lg:text-[15px] max-w-md lg:max-w-[540px] mx-auto leading-relaxed">
            Locum work allows healthcare professionals to choose shift work that fits their schedule, similar to freelancing in healthcare. Medics Link makes it easy to find and apply for locum shifts, with transparent pay and benefits.
          </p>
        </div>
      </div>

      <LocumFlow />
    </section>
  );
}