"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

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
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#F3EAD9]/95 backdrop-blur-md shadow-sm" : "bg-[#F5EBDB]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between py-5">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/assets/logo.svg"
              alt="Medics Link logo"
              width={28}
              height={29}
              className="group-hover:scale-105 transition-transform"
            />
            <span className="font-bold text-[#2E865E] text-base tracking-tight">
              Medics Link
            </span>
          </Link>

          <div className="hidden min-[800px]:flex items-center gap-9 text-[15px] font-medium text-gray-800">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="hover:text-[#2E865E] transition-colors whitespace-nowrap"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden min-[800px]:block shrink-0">
            <a
              href="#"
              className="bg-[#3A8A63] text-white text-[15px] font-semibold px-7 py-2.5 rounded-[15px] hover:bg-[#2E865E] transition-colors"
            >
              Download App
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="min-[800px]:hidden p-2 rounded-lg hover:bg-[#FFC77D]/20 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span
                className={`block w-5 h-0.5 bg-gray-800 transition-all ${
                  menuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-gray-800 transition-all ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-gray-800 transition-all ${
                  menuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="border-b border-black/10" />
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="min-[800px]:hidden bg-[#F5EBDB] border-t border-[#FFC77D]/30 px-6 py-4 space-y-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="block text-sm font-medium text-gray-700 hover:text-[#2E865E] py-1.5"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#"
            className="block bg-[#3A8A63] text-white text-sm font-bold px-5 py-3 rounded-xl text-center mt-3"
          >
            Download App
          </a>
        </div>
      )}
    </nav>
  );
}
