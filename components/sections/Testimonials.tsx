import Image from "next/image";

const testimonials = [
  {
    name: "Dr. Amaka C.",
    role: "Consultant Physician",
    img: "/assets/photo-doctor.png",
    quote:
      "Medico Link has completely changed how I work. I pick my shifts around my schedule and the payment is always on time. It's freedom I never had before working as a locum physician.",
  },
  {
    name: "Favour Genesis",
    role: "Hiring Manager, Neutral",
    img: "/assets/photo-team.png",
    quote:
      "We used to spend days finding locum staff through agencies. Now we post a shift and have qualified applicants within hours. An incredible platform for our hiring team.",
  },
  {
    name: "Nurse Chisom Eze",
    role: "Registered Nurse",
    img: "/assets/photo-ward.jpg",
    quote:
      "As a nurse with a young family, the flexibility Medico Link offers is a lifesaver. I work when I want, earn great pay, and never feel overworked or undervalued at all.",
  },
  {
    name: "Yusuf Alhassane",
    role: "Consultant, hospital",
    img: "/assets/photo-doctor.png",
    quote:
      "We are doing great to be the staff of Clinic Serene for our work and ours, but when it came to this platform. There are many new opportunities and I had no idea to choose — and I'm Certified Doctor.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#F1E9D8] rounded-full px-4 py-1.5 text-xs text-gray-700 font-semibold mb-6">
            <span className="w-2 h-2 bg-[#5A9BD4] rounded-full" />
            Testimonials
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            What Our Users Are Saying
          </h2>

          <p className="text-gray-400 text-sm max-w-sm mx-auto leading-relaxed">
            We are always improving, driven by real feedback from the healthcare
            professionals and organisations who use our platform every day.
          </p>
        </div>

        {/* 4-column card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-5 flex flex-col justify-between border border-[#F0C886] border-r-[3px] border-b-4 transition-colors duration-300 hover:border-[#E8B567]"
            >
              {/* Quote text */}
              <p className="text-gray-500 text-xs leading-relaxed mb-6">
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                  <Image
                    src={t.img}
                    alt={t.name}
                    width={36}
                    height={36}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900 leading-tight">
                    {t.name}
                  </p>
                  <p className="text-[10px] text-gray-400 leading-tight mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
