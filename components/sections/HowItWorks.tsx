const steps = [
  { text: "Browse or post job openings, easily." },
  { text: "Get matched with suitable professionals or organisations." },
  { text: "Apply, review job openings and start working with vetted budgets." },
  { text: "Accept the role and take on new professional commitments." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 lg:py-24 px-5 lg:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2 bg-[#F5EBDB] border border-[#FFC77D]/40 rounded-full px-4 py-1.5 text-xs text-gray-700 font-semibold mb-5">
            <span className="w-2 h-2 bg-[#87CEEA] rounded-full" />
            The Right Approach
          </div>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900 mb-4">How It Works</h2>
          <p className="text-gray-500 text-sm max-w-xs lg:max-w-md mx-auto">
            Four easy steps to finding your next job or professionals.
          </p>
        </div>

        {/* Mobile: vertical / Desktop: 4-col */}
        <div className="flex flex-col lg:grid lg:grid-cols-4 gap-4">
          {steps.map((step, i) => (
            <div key={i} className="bg-white border-2 border-[#FFC77D] rounded-2xl p-5 lg:p-6 hover:shadow-md transition-all duration-300">
              <div className="w-8 h-8 rounded-full bg-[#FFC77D]/30 flex items-center justify-center mb-3">
                <span className="text-sm font-extrabold text-[#B07A30]">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
