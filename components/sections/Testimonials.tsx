import Image from "next/image";

const testimonials = [
  {
    name: "Dr. Amaka C.",
    role: "Consultant Physician",
    img: "/assets/photo-doctor.png",
    quote:
      "Medics Link has streamlined our staffing process, saving us time and resources. The app’s friendly UI and robust features have made it so easy to find and manage staff, ensuring...",
  },
  {
    name: "Favour Genesis",
    role: "Hiring Manager, Neutral",
    img: "/assets/photo-team.png",
    quote:
      "I've been using Medics Link for a few months now, and it's been a game-changer! I can easily browse shifts that fit my schedule and skills, and the app makes it simple to manage my bookings...",
  },
  {
    name: "Nurse Chisom Eze",
    role: "Registered Nurse",
    img: "/assets/photo-ward.jpg",
    quote:
      "Medics Link has helped me find flexible work that suits my lifestyle. The app is user-friendly, and the support team is always available to assist. I love that I can choose from various shifts and facilities...",
  },
  {
    name: "Yusuf Alhassane",
    role: "Human Resource",
    img: "/assets/photo-doctor.png",
    quote:
      "We were struggling to find qualified candidates for our open positions, but Medics Link has been a lifesaver! The app has connected us with talented healthcare professionals, and the more efficient. ",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#F5EBDB] rounded-full px-[20px] py-[15px] text-sm border-none text-[#000000] mb-6">
            <span className="w-[16px] h-[16px] bg-[#16A1FD] rounded-full animate-pulse" />
            Testimonials
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-[#000000] tracking-tight mb-4">
            What Our Users Are Saying
          </h2>

          <p className="text-[#000000] text-sm max-w-sm mx-auto leading-relaxed">
            We are constantly improving our software with feedback from the best teams in the world
          </p>
        </div>

        {/* 4-column card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-5 flex flex-col justify-between border border-[#FFC77D] border-r-[6px] border-b-6 border-[3px] transition-colors duration-300 hover:border-[#E8B567]"
            >
              {/* Quote text */}
              <p className="text-[#1F1F1F] text-xs leading-relaxed mb-6">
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
                  <p className="text-xs font-bold text-[#1F1F1F] leading-tight">
                    {t.name}
                  </p>
                  <p className="text-[10px] text-[#1F1F1F] leading-tight mt-0.5">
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
