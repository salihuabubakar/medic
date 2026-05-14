const steps = [
  { num: "01", title: "Create Your Profile", desc: "Sign up and complete your professional profile with your qualifications, specialisation, and verified credentials.", tag: "Professionals & Hospitals" },
  { num: "02", title: "Browse or Post Shifts", desc: "Healthcare workers browse available shifts. Hospitals and clinics post their staffing needs directly on the platform.", tag: "Both" },
  { num: "03", title: "Get Matched & Hired", desc: "Hospitals review applications and confirm the best-fit candidate. Accept your job offer directly in the app.", tag: "Both" },
  { num: "04", title: "Work & Get Paid", desc: "Complete your shift, log check-in and check-out, and receive secure, automatic payment every time.", tag: "Professionals" },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-[#2E865E]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5 text-xs text-white font-semibold mb-4">
            Simple Process
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">How It Works</h2>
          <p className="text-white/70 mt-4 max-w-md mx-auto">Get started in four simple steps — whether you&apos;re a professional or a healthcare facility.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {steps.map((step) => (
            <div key={step.num} className="flex gap-5 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/15 hover:bg-white/15 transition-colors">
              <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-[#FFC77D] flex items-center justify-center shadow-lg">
                <span className="text-white font-extrabold text-lg">{step.num}</span>
              </div>
              <div>
                <h3 className="font-bold text-white text-lg mb-1">{step.title}</h3>
                <span className="inline-block text-xs bg-white/20 text-white/80 rounded-full px-3 py-0.5 mb-3">{step.tag}</span>
                <p className="text-white/70 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#" className="inline-block bg-[#FFC77D] text-white font-bold px-10 py-4 rounded-full hover:bg-[#F0A94A] transition-all shadow-xl shadow-black/20 hover:-translate-y-0.5">
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
}
