const cards = [
  { text: "Finding qualified professionals is a challenge for many healthcare employers." },
  { text: "No clear platform exists for clinicians seeking flexible and part-time placements." },
  { text: "Posting free job adverts and attracting only manually vetted candidates." },
  { text: "Communication barriers between facilities and healthcare professionals." },
];

export default function HiringGap() {
  return (
    <section id="about" className="py-16 lg:py-24 px-5 lg:px-6 bg-[#F5EBDB]">
      <div className="max-w-6xl mx-auto">

        {/* Badge + heading */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white border border-[#2E865E]/20 rounded-full px-4 py-1.5 text-xs text-[#2E865E] font-semibold mb-5 shadow-sm">
            <span className="w-2 h-2 bg-[#2E865E] rounded-full" />
            Problem Statement
          </div>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            The Healthcare<br />Hiring Gap
          </h2>
          <p className="text-gray-500 text-sm max-w-xs lg:max-w-lg mx-auto">
            A disconnect between facilities and healthcare professionals.
          </p>
        </div>

        {/* Mobile: vertical stack / Desktop: 4-col grid */}
        <div className="flex flex-col lg:grid lg:grid-cols-4 gap-4">
          {cards.map((card, i) => (
            <div
              key={i}
              className="bg-white border-2 border-[#FFC77D] rounded-2xl p-5 lg:p-6 hover:shadow-md transition-all duration-300"
            >
              <div className="w-8 h-8 rounded-full bg-[#FFC77D]/30 flex items-center justify-center mb-3">
                <span className="text-sm font-extrabold text-[#B07A30]">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
