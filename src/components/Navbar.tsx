"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Fashion", href: "/fashion" },
  { label: "Beauty",  href: "/beauty"  },
  { label: "Culture", href: "/culture" },
  { label: "History", href: "/history" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-md shadow-[0_1px_0_rgba(186,141,132,0.2)]"
            : "bg-chic-cream/80 backdrop-blur-sm"
        }`}
      >
        {/* Top thin accent bar */}
        <div className="h-px bg-gradient-to-r from-transparent via-chic-blush to-transparent" />

        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center h-[68px]">

            {/* Left nav links */}
            <nav className="hidden md:flex items-center gap-8">
              {NAV_LINKS.slice(0, 2).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-underline text-[11px] tracking-[0.18em] uppercase font-medium transition-colors duration-200 ${
                    pathname.startsWith(link.href)
                      ? "text-chic-sepia active"
                      : "text-chic-sepia-light hover:text-chic-sepia"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Brand */}
            <Link
              href="/"
              className="font-serif text-[26px] font-light tracking-[0.35em] text-chic-sepia uppercase text-center whitespace-nowrap hover:opacity-75 transition-opacity duration-200"
            >
              The&nbsp;<span className="tracking-[0.5em]">Chic</span>
            </Link>

            {/* Right nav links */}
            <nav className="hidden md:flex items-center justify-end gap-8">
              {NAV_LINKS.slice(2).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-underline text-[11px] tracking-[0.18em] uppercase font-medium transition-colors duration-200 ${
                    pathname.startsWith(link.href)
                      ? "text-chic-sepia active"
                      : "text-chic-sepia-light hover:text-chic-sepia"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                aria-label="Search"
                className="text-chic-sepia-light hover:text-chic-sepia transition-colors duration-200"
              >
                <Search size={16} strokeWidth={1.5} />
              </button>
            </nav>

            {/* Mobile menu button */}
            <button
              aria-label="Toggle menu"
              className="md:hidden justify-self-end text-chic-sepia-light hover:text-chic-sepia transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Bottom accent */}
        <div className="h-px bg-gradient-to-r from-transparent via-[rgba(186,141,132,0.25)] to-transparent" />
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-chic-cream/96 backdrop-blur-md flex flex-col items-center justify-center gap-8 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-serif text-3xl font-light italic text-chic-sepia hover:text-chic-rose transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
