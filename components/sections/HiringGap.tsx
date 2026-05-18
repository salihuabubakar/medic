const cards = [
  {
    text: "Finding qualified candidates is a significant challenge.",
  },
  {
    text: "Hiring processes are often lengthy and inefficient.",
  },
  {
    text: "Agency fees are expensive and eat into already limited budgets.",
  },
  {
    text: "Communication between facilities and professionals is often disjointed and ineffective.",
  },
];

export default function HiringGap() {
  return (
    <section id="about" className="py-16 lg:py-24 px-5 lg:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2 bg-[#F5EBDB] border-none rounded-full px-[20px] py-[15px] text-sm text-[#000000] mb-5">
            <span className="w-[16px] h-[16px] bg-[#16A1FD] rounded-full animate-pulse" />
            Problem Statement
          </div>

          <h2 className="text-3xl lg:text-[46px] font-extrabold text-[#1A1A1A] mb-4 leading-[1.1] tracking-tight">
            The Healthcare
            <br className="lg:hidden" /> Hiring Gap
          </h2>

          <p className="text-[#000000] text-sm lg:text-[15px] max-w-xs lg:max-w-lg mx-auto">
            A disconnect between facilities and healthcare professionals.
          </p>
        </div>

        {/* Mobile: 1-col / Tablet: 2-col / Desktop: 4-col */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-5">
          {cards.map((card, i) => (
            <div
              key={i}
              className="bg-white flex flex-row items-center rounded-2xl p-5 lg:p-6 border border-[#FFC77D] border-r-[6px] border-b-6 border-[3px] transition-colors duration-300 hover:border-[#E8B567] shadow-[rgba(255, 199, 125, 1)]"
            >
              <p className="text-[#1F1F1F] leading-relaxed">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
