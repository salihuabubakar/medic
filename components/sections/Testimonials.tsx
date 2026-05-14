import Image from "next/image";

const testimonials = [
  {
    name: "Dr. Amaka Okonkwo",
    role: "Consultant Physician",
    img: "/assets/photo-doctor.png",
    quote: "Medico Link has completely changed how I work. I pick my shifts around my schedule and the payment is always on time. It's freedom I never had before.",
    rating: 5,
    accent: "border-t-[#2E865E]",
  },
  {
    name: "Favour Genesis",
    role: "Hiring Manager, Oakland Hospital",
    img: "/assets/photo-team.png",
    quote: "We used to spend days finding locum staff through agencies. Now we post a shift and have qualified applicants within hours. An incredible platform.",
    rating: 5,
    accent: "border-t-[#87CEEA]",
  },
  {
    name: "Nurse Chisom Eze",
    role: "Registered Nurse",
    img: "/assets/photo-ward.jpg",
    quote: "As a nurse with a young family, the flexibility Medico Link offers is a lifesaver. I work when I want, earn great pay, and never feel overworked.",
    rating: 5,
    accent: "border-t-[#FFC77D]",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-[#F7F7F7] border border-gray-200 rounded-full px-4 py-1.5 text-xs text-[#2E865E] font-semibold mb-4">
            Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">What People Are Saying</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={t.name} className={`bg-[#F7F7F7] rounded-2xl p-7 shadow-sm border-t-4 ${t.accent} hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col ${i === 1 ? "md:mt-6" : ""}`}>
              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} className="text-[#FFC77D]">★</span>
                ))}
              </div>
              {/* Quote */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1 italic">&ldquo;{t.quote}&rdquo;</p>
              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <div className="w-11 h-11 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 ring-2 ring-[#D9EEE4]">
                  <Image src={t.img} alt={t.name} width={44} height={44} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
