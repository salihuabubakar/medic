import Image from "next/image";

const points = [
  "Verified healthcare professionals only",
  "Shift-based contracts with built-in payment protection",
  "Real-time notifications for new opportunities",
  "Transparent reviews and credential verification",
];

const photos = [
  { src: "/assets/photo-hospital.jpg", alt: "Hospital", offset: "" },
  { src: "/assets/photo-lab.jpg", alt: "Lab", offset: "mt-6" },
  { src: "/assets/photo-ward.jpg", alt: "Ward", offset: "" },
  { src: "/assets/photo-doctor-desk.jpg", alt: "Doctor at desk", offset: "-mt-6" },
];

export default function HiringGap() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Image grid */}
          <div className="flex-1 grid grid-cols-2 gap-4">
            {photos.map((p) => (
              <div key={p.alt} className={`relative overflow-hidden rounded-2xl shadow-md ${p.offset}`}>
                <Image src={p.src} alt={p.alt} width={280} height={210} className="w-full h-52 object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>

          {/* Text */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-[#FFC77D]/20 border border-[#FFC77D] rounded-full px-4 py-1.5 text-xs text-[#B07A30] font-semibold mb-5">
              The Problem
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">The Healthcare<br />Hiring Gap</h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              Hospitals and clinics constantly struggle to fill urgent staffing gaps. Meanwhile, thousands of qualified healthcare professionals sit idle between full-time roles — unable to monetise their skills flexibly.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Medico Link bridges this gap by creating a marketplace where healthcare institutions can post shifts and professionals can apply — all within minutes.
            </p>
            <ul className="space-y-4">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#D9EEE4] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5 text-[#2E865E]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
