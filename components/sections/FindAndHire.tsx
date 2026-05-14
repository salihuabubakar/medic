import Image from "next/image";

export default function FindAndHire() {
  return (
    <section id="hire" className="bg-[#F5EBDB] py-12 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Full-width cream banner card */}
        <div className="bg-[#FFC77D] rounded-3xl overflow-hidden flex flex-col lg:flex-row items-stretch min-h-[320px] relative">

          {/* Left: text */}
          <div className="flex-1 p-10 lg:p-14 flex flex-col justify-center relative z-10">
            {/* Circle accent */}
            <div className="absolute left-6 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-white/50 hidden lg:block" />

            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-5">
              Find Your Next Job<br />Or Professionals
            </h2>
            <p className="text-gray-800 text-sm leading-relaxed max-w-sm mb-8">
              Sign up today and get your next locum or full-time job. Sign up as an organisation, hire and manage all your staff and scheduling in one platform.
            </p>
            <div>
              <a
                href="#"
                className="inline-block bg-[#2E865E] text-white font-bold px-8 py-3.5 rounded-full hover:bg-[#236B4A] transition-all shadow-lg shadow-[#2E865E]/25 hover:-translate-y-0.5 text-sm"
              >
                Download App
              </a>
            </div>

            {/* Subtle grid lines on left panel */}
            <div className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* Right: green box + team photo */}
          <div className="flex-shrink-0 lg:w-[46%] relative">
            <div className="absolute inset-0 bg-[#2E865E] rounded-bl-none rounded-tl-none" />
            <div className="relative h-full min-h-[280px]">
              <Image
                src="/assets/photo-team.png"
                alt="Healthcare team"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
