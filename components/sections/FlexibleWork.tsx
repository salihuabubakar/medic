import Image from "next/image";

export default function FlexibleWork() {
  return (
    <section className="bg-[#F7F7F7] pt-20 pb-0 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Heading — centered */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 text-xs text-[#2E865E] font-semibold mb-5 shadow-sm">
            <span className="w-2 h-2 bg-[#87CEEA] rounded-full" />
            Why Locum?
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-5">
            Flexible Shift Work For<br />Healthcare Professionals
          </h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto leading-relaxed">
            Locum work lets healthcare professionals choose shift work that fits their schedule, similar to freelancing in healthcare. Medico Link makes it easy to find and apply for locum shifts, with transparent pay and benefits.
          </p>
        </div>

        {/* App screenshot cards with arrows — flow diagram */}
        <div className="flex items-stretch justify-center gap-0 overflow-x-auto pb-0">

          {/* Card 1 */}
          <div className="flex-shrink-0 w-52 bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <Image src="/assets/app-search.png" alt="Search jobs screen" width={208} height={300} className="w-full h-56 object-cover object-top" />
            <div className="p-4">
              <p className="text-xs font-bold text-gray-900 mb-1">Search Jobs</p>
              <p className="text-xs text-gray-500 leading-relaxed">Browse available locum and full-time shifts near you.</p>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex items-center justify-center flex-shrink-0 px-1">
            <svg className="w-8 h-8 text-[#FFC77D]" fill="none" viewBox="0 0 32 32">
              <path d="M6 16h20M20 10l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Card 2 */}
          <div className="flex-shrink-0 w-52 bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <Image src="/assets/app-detail.png" alt="Job detail screen" width={208} height={300} className="w-full h-56 object-cover object-top" />
            <div className="p-4">
              <p className="text-xs font-bold text-gray-900 mb-1">View Job Details</p>
              <p className="text-xs text-gray-500 leading-relaxed">Review shift requirements, pay rate and responsibilities.</p>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex items-center justify-center flex-shrink-0 px-1">
            <svg className="w-8 h-8 text-[#FFC77D]" fill="none" viewBox="0 0 32 32">
              <path d="M6 16h20M20 10l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Card 3 */}
          <div className="flex-shrink-0 w-52 bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <Image src="/assets/app-offer.png" alt="Job offer screen" width={208} height={300} className="w-full h-56 object-cover object-top" />
            <div className="p-4">
              <p className="text-xs font-bold text-gray-900 mb-1">Receive Offer</p>
              <p className="text-xs text-gray-500 leading-relaxed">Accept or reject the formal job offer in the app.</p>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex items-center justify-center flex-shrink-0 px-1">
            <svg className="w-8 h-8 text-[#FFC77D]" fill="none" viewBox="0 0 32 32">
              <path d="M6 16h20M20 10l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Card 4 */}
          <div className="flex-shrink-0 w-52 bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <Image src="/assets/app-active.png" alt="Active job screen" width={208} height={300} className="w-full h-56 object-cover object-top" />
            <div className="p-4">
              <p className="text-xs font-bold text-gray-900 mb-1">Work & Get Paid</p>
              <p className="text-xs text-gray-500 leading-relaxed">Log shifts, confirm payment and get paid securely.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
