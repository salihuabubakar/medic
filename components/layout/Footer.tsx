export default function Footer() {
  const socials = [
    {
      label: "Facebook",
      href: "#",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
        </svg>
      ),
    },
    {
      label: "Twitter",
      href: "#",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: "#",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      href: "#",
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.5"
            cy="6.5"
            r="0.5"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-[#2E865E] px-6 pt-16 pb-8">
      <div className="max-w-6xl mx-auto text-center">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {/* Stethoscope icon */}
          <svg
            className="w-6 h-6 text-[#FFC77D]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              d="M4.8 2.3A.3.3 0 105 2H4a2 2 0 00-2 2v5a6 6 0 006 6 6 6 0 006-6V4a2 2 0 00-2-2h-1a.2.2 0 10.3.3"
              strokeLinecap="round"
            />
            <path
              d="M8 15v1a6 6 0 006 6 6 6 0 006-6v-4"
              strokeLinecap="round"
            />
            <circle cx="20" cy="10" r="2" />
          </svg>
          <span className="font-bold text-white text-xl tracking-tight">
            Medico Link
          </span>
        </div>

        {/* Tagline */}
        <p className="text-white font-semibold text-base mb-2">
          Serving Both Health Workers and Health Organizations
        </p>
        <p className="text-white/70 text-sm max-w-sm mx-auto leading-relaxed mb-10">
          Your innovative platform for locum and full-time health work
          opportunities.
        </p>

        {/* Contact info */}
        <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-2">
          Contact Info
        </p>
        <a
          href="mailto:hello@medicolink.com"
          className="text-white/80 text-sm hover:text-white transition-colors mb-6 block"
        >
          hello@medicolink.com
        </a>

        {/* Social icons */}
        <div className="flex items-center justify-center gap-3 mb-12">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/30 transition-colors flex items-center justify-center text-white"
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 mb-8" />

        {/* Copyright */}
        <p className="text-white/50 text-xs">
          Copyright © {new Date().getFullYear()} Medico Link. All Rights
          Reserved.
        </p>
      </div>
    </footer>
  );
}
