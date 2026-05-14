import Image from "next/image";

const steps = [
  { n: "1", title: "Post Your Shift", desc: "Describe the role, shift time, pay rate, required qualifications, and any special requirements." },
  { n: "2", title: "Review Applicants", desc: "Browse verified professional profiles, check credentials and reviews, then select your preferred candidates." },
  { n: "3", title: "Confirm & Track", desc: "Send a formal job offer in the app. Track shift logs, check-ins, and check-outs in real-time." },
  { n: "4", title: "Release Payment", desc: "Once the shift is complete and confirmed, release payment securely through the platform." },
];

export default function ForEmployers() {
  return (
    <section className="py-24 px-6 bg-[#F5EBDB]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Text */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-[#FFC77D]/30 border border-[#FFC77D] rounded-full px-4 py-1.5 text-xs text-[#B07A30] font-semibold mb-5">
              For Hospitals & Clinics
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">How It Works<br />For Employers</h2>
            <p className="text-gray-600 leading-relaxed mb-10 max-w-md">
              Post a shift, review applicants, confirm the hire, and track shift completion — all on one platform. Say goodbye to agency fees and last-minute scrambles.
            </p>
            <div className="space-y-6">
              {steps.map((step) => (
                <div key={step.n} className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-full bg-[#2E865E] text-white text-sm font-bold flex items-center justify-center flex-shrink-0 shadow-md shadow-[#2E865E]/25">
                    {step.n}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 mb-1">{step.title}</p>
                    <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <a href="#" className="inline-block mt-10 bg-[#FFC77D] text-white font-bold px-8 py-4 rounded-full hover:bg-[#F0A94A] transition-all shadow-lg shadow-[#FFC77D]/30 hover:-translate-y-0.5">
              Start Hiring Today
            </a>
          </div>

          {/* Image */}
          <div className="flex-1">
            <div className="relative">
              <div className="absolute inset-0 bg-[#87CEEA]/30 rounded-3xl translate-x-4 translate-y-4" />
              <Image src="/assets/photo-team.png" alt="Healthcare team" width={520} height={400} className="relative rounded-3xl object-cover w-full shadow-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
