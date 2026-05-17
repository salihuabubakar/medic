const cards = [
  {
    text: "Finding qualified professionals is a challenge for many healthcare employers.",
  },
  {
    text: "No clear platform exists for clinicians seeking flexible and part-time placements.",
  },
  {
    text: "Posting free job adverts and attracting only manually vetted candidates.",
  },
  {
    text: "Communication barriers between facilities and healthcare professionals.",
  },
];

export default function HiringGap() {
  return (
    <section id="about" className="py-16 lg:py-24 px-5 lg:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2 bg-[#faf3ea] border-none rounded-full px-4 py-1.5 text-xs text-gray-800 font-semibold mb-5">
            <span className="w-2.5 h-2.5 bg-[#5A9BD4] rounded-full" />
            Problem Statement
          </div>

          <h2 className="text-3xl lg:text-[46px] font-extrabold text-[#1A1A1A] mb-4 leading-[1.1] tracking-tight">
            The Healthcare
            <br className="lg:hidden" /> Hiring Gap
          </h2>

          <p className="text-gray-500 text-sm lg:text-[15px] max-w-xs lg:max-w-lg mx-auto">
            A disconnect between facilities and healthcare professionals.
          </p>
        </div>

        {/* Mobile: 1-col / Tablet: 2-col / Desktop: 4-col */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-5">
          {cards.map((card, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 lg:p-6 border border-[#F0C886] border-r-[3px] border-b-4 transition-colors duration-300 hover:border-[#E8B567]"
            >
              <p className="text-gray-600 text-sm leading-relaxed">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
