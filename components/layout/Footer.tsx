import Link from "next/link";

const footerLinks = {
  Platform: [
    { label: "For Professionals", href: "#" },
    { label: "For Hospitals", href: "#hire" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Download App", href: "#" },
  ],
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "#contact" },
    { label: "Privacy Policy", href: "#" },
  ],
  Support: [
    { label: "Help Center", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Careers", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 mb-12">
          <div className="lg:w-80">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#2E865E] flex items-center justify-center">
                <span className="text-white text-sm font-bold">M</span>
              </div>
              <span className="font-bold text-lg">Medico Link</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              The future of flexible healthcare staffing in Nigeria. Connecting qualified professionals with opportunities that fit their life.
            </p>
            <div className="flex gap-3">
              {[["T","Twitter"], ["L","LinkedIn"], ["I","Instagram"]].map(([letter, label]) => (
                <a key={label} href="#" aria-label={label} className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-xs font-semibold hover:bg-[#2E865E] transition-colors">{letter}</a>
              ))}
            </div>
          </div>
          <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([section, links]) => (
              <div key={section}>
                <h4 className="font-semibold text-sm mb-4 text-white/90">{section}</h4>
                <ul className="space-y-2.5">
                  {links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-gray-400 text-sm hover:text-white transition-colors">{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Medico Link. All rights reserved.</p>
          <div className="flex gap-3">
            {[["🍎", "App Store"], ["▶", "Google Play"]].map(([icon, label]) => (
              <a key={label} href="#" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors rounded-xl px-4 py-2.5 text-sm font-medium">
                <span>{icon}</span> {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
