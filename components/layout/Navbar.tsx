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
    { label: "About", href: "#about" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "For Hospitals", href: "#hire" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100" : "bg-transparent"}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-[#2E865E] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <span className="text-white text-sm font-bold">M</span>
          </div>
          <span className="font-bold text-[#2E865E] text-lg tracking-tight">Medico Link</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-[#2E865E] transition-colors">{l.label}</a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#contact" className="text-sm font-semibold text-[#2E865E] hover:underline">Log In</a>
          <a href="#" className="bg-[#2E865E] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#236B4A] transition-colors shadow-md shadow-[#2E865E]/20">Get Started</a>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden p-2 rounded-lg hover:bg-[#F7F7F7] transition-colors" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <div className="space-y-1.5">
            <span className={`block w-5 h-0.5 bg-gray-700 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-gray-700 transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-gray-700 transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="block text-sm font-medium text-gray-700 hover:text-[#2E865E] py-1" onClick={() => setMenuOpen(false)}>{l.label}</a>
          ))}
          <a href="#" className="block bg-[#2E865E] text-white text-sm font-semibold px-5 py-3 rounded-full text-center mt-2">Get Started</a>
        </div>
      )}
    </nav>
  );
}
