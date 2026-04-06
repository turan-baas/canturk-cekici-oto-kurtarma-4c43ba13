"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#anasayfa", label: "Ana Sayfa" },
  { href: "#hakkimizda", label: "Hakkımızda" },
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#iletisim", label: "İletişim" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 shadow-lg backdrop-blur-[12px]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#anasayfa"
          className="font-[var(--font-heading)] text-xl font-bold tracking-tight"
        >
          <span className={scrolled ? "text-[var(--color-primary)]" : "text-white"}>
            CANTÜRK
          </span>{" "}
          <span className="text-[var(--color-accent)]">ÇEKİCİ</span>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link text-[0.8rem] uppercase tracking-[0.15em] font-medium transition-colors duration-300 ${
                scrolled
                  ? "text-[var(--color-text)] hover:text-[var(--color-accent)]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+905551669494"
            className="bg-[var(--color-accent)] text-white text-[0.8rem] uppercase tracking-[0.15em] font-medium px-7 py-2.5 rounded-full hover:bg-[var(--color-accent-dark)] hover:scale-[1.03] hover:shadow-2xl transition-all duration-300"
          >
            Hemen Ara
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-1.5 z-50"
          aria-label="Menü"
        >
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen
                ? "rotate-45 translate-y-[5px] bg-white"
                : scrolled
                ? "bg-[var(--color-primary)]"
                : "bg-white"
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen
                ? "opacity-0"
                : scrolled
                ? "bg-[var(--color-primary)]"
                : "bg-white"
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen
                ? "-rotate-45 -translate-y-[5px] bg-white"
                : scrolled
                ? "bg-[var(--color-primary)]"
                : "bg-white"
            }`}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-[var(--color-primary)]/95 backdrop-blur-md flex flex-col items-center justify-center mobile-menu-enter lg:hidden">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`menu-item stagger-${i + 1} text-white text-2xl font-[var(--font-heading)] font-semibold tracking-wide py-4 hover:text-[var(--color-accent)] transition-colors`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+905551669494"
            onClick={() => setMenuOpen(false)}
            className={`menu-item stagger-5 mt-8 bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:bg-[var(--color-accent-dark)] transition-all duration-300`}
          >
            Hemen Ara
          </a>
        </div>
      )}
    </header>
  );
}
