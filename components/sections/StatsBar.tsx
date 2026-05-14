const stats = [
  { num: "10k+", label: "Shifts Completed" },
  { num: "500+", label: "Healthcare Professionals" },
  { num: "200+", label: "Partner Hospitals" },
  { num: "4.9★", label: "App Rating" },
];

export default function StatsBar() {
  return (
    <section className="bg-[#2E865E] py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-0 md:divide-x md:divide-white/20">
          {stats.map((s) => (
            <div key={s.label} className="text-center px-10 py-2">
              <p className="text-3xl font-extrabold text-white">{s.num}</p>
              <p className="text-sm text-white/70 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
