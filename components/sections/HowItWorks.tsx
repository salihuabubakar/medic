const steps = [
  { text: "Browse or post job openings easily." },
  { text: "Get matched with suitable professionals or organisations." },
  { text: "Agency fees are expensive and eat into already limited budgets." },
  { text: "Enjoy a secure and transparent payment processing." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 lg:py-24 px-5 lg:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2 bg-[#F5EBDB] rounded-full px-[20px] py-[15px] text-sm border-none text-[#000000] mb-5">
            <span className="w-[16px] h-[16px] bg-[#16A1FD] rounded-full animate-pulse" />
            The Smarter Way Forward
          </div>
          <h2 className="text-3xl lg:text-[46px] font-extrabold text-[#000000] leading-[1.1] tracking-tight mb-4">
            How It Works
          </h2>
          <p className="text-[#000000] text-sm lg:text-[15px] max-w-xs lg:max-w-[520px] mx-auto">
            Four easy steps to finding your next job or professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-5">
          {steps.map((step, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 lg:p-6 border border-[#FFC77D] border-r-[6px] border-b-6 border-[3px] transition-colors duration-300 hover:border-[#E8B567]"
            >
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
