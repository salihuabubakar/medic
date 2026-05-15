import Image from "next/image";

export default function FlexibleWork() {
  return (
    <section className="bg-[#F7F7F7] pt-16 lg:pt-20 pb-0 px-5 lg:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 lg:mb-14">
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 text-xs text-[#2E865E] font-semibold mb-5 shadow-sm">
            <span className="w-2 h-2 bg-[#87CEEA] rounded-full" />
            Why Locum?
          </div>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-5">
            Flexible Shift Work For<br />Healthcare Professionals
          </h2>
          <p className="text-gray-500 text-sm max-w-xs lg:max-w-xl mx-auto leading-relaxed">
            Locum work lets healthcare professionals choose shift work that fits their schedule, similar to freelancing in healthcare. Medico Link makes it easy to find and apply for locum shifts, with transparent pay and benefits.
          </p>
        </div>

        {/* Scrollable card flow */}
        <div className="flex items-stretch gap-0 overflow-x-auto pb-4 -mx-5 px-5 lg:mx-0 lg:px-0 lg:justify-center scrollbar-hide">
          {[
            { src: "/assets/app-search.png", title: "Search Jobs", desc: "Browse available locum and full-time shifts near you." },
            { src: "/assets/app-detail.png", title: "View Job Details", desc: "Review shift requirements, pay rate and responsibilities." },
            { src: "/assets/app-offer.png", title: "Receive Offer", desc: "Accept or reject the formal job offer in the app." },
            { src: "/assets/app-active.png", title: "Work & Get Paid", desc: "Log shifts, confirm payment and get paid securely." },
          ].map((card, i, arr) => (
            <div key={card.title} className="flex items-center flex-shrink-0">
              <div className="w-44 lg:w-52 bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden flex-shrink-0">
                <Image src={card.src} alt={card.title} width={208} height={300} className="w-full h-48 lg:h-56 object-cover object-top" />
                <div className="p-3 lg:p-4">
                  <p className="text-xs font-bold text-gray-900 mb-1">{card.title}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{card.desc}</p>
                </div>
              </div>
              {i < arr.length - 1 && (
                <div className="flex-shrink-0 px-1">
                  <svg className="w-7 h-7 text-[#FFC77D]" fill="none" viewBox="0 0 32 32">
                    <path d="M6 16h20M20 10l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
