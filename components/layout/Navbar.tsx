"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Problem Statement", href: "#about" },
    { label: "Solution", href: "#solution" },
    { label: "Locum", href: "#hire" },
    { label: "Contact Us", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#F5EBDB]/95 backdrop-blur-md shadow-sm" : "bg-[#F5EBDB]"}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-full bg-[#FFC77D] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <span className="text-white text-xs font-bold">M</span>
          </div>
          <span className="font-bold text-gray-900 text-base tracking-tight">Medico Link</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-700">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-[#2E865E] transition-colors whitespace-nowrap">
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <a href="#" className="bg-[#2E865E] text-white text-sm font-bold px-6 py-2.5 rounded-full hover:bg-[#236B4A] transition-colors shadow-md shadow-[#2E865E]/20">
            Join Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden p-2 rounded-lg hover:bg-[#FFC77D]/20 transition-colors" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <div className="space-y-1.5">
            <span className={`block w-5 h-0.5 bg-gray-800 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-gray-800 transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-gray-800 transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#F5EBDB] border-t border-[#FFC77D]/30 px-6 py-4 space-y-3">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="block text-sm font-medium text-gray-700 hover:text-[#2E865E] py-1.5" onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#" className="block bg-[#2E865E] text-white text-sm font-bold px-5 py-3 rounded-full text-center mt-3">
            Join Now
          </a>
        </div>
      )}
    </nav>
  );
}
