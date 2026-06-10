"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

const FOOTER_LINKS = [
  { label: "Fashion", href: "/fashion" },
  { label: "Beauty",  href: "/beauty"  },
  { label: "Culture", href: "/culture" },
  { label: "History", href: "/history" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "Pinterest",  href: "#" },
  { label: "Twitter",   href: "#" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-chic-sepia text-chic-cream">
      {/* Top accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-chic-rose to-transparent opacity-40" />

      <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-8">

        {/* Brand */}
        <div className="text-center mb-2">
          <Link href="/" className="font-serif text-[2.5rem] font-light tracking-[0.4em] uppercase hover:opacity-70 transition-opacity duration-200">
            The Chic
          </Link>
        </div>
        <p className="text-center text-[10px] tracking-[0.22em] uppercase text-chic-blush mb-12">
          Fashion · Beauty · Culture · History
        </p>

        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2px_1fr_2px_1fr] gap-8 md:gap-0 mb-12">

          {/* Navigate */}
          <div>
            <h4 className="text-[9px] tracking-[0.28em] uppercase text-chic-blush mb-5">Navigate</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-chic-cream/60 hover:text-chic-cream transition-colors duration-200 tracking-[0.05em]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Vertical rule */}
          <div className="hidden md:block bg-chic-blush/20 mx-8" />

          {/* Newsletter */}
          <div className="text-center">
            <h4 className="text-[9px] tracking-[0.28em] uppercase text-chic-blush mb-4">The Inner Circle</h4>
            <p className="font-serif text-lg font-light italic text-chic-cream/70 leading-relaxed mb-6">
              &ldquo;Follow us so you don&apos;t miss<br />what&rsquo;s coming next.&rdquo;
            </p>

            {subscribed ? (
              <p className="text-[12px] tracking-[0.1em] text-chic-blush italic font-serif">
                Welcome to The Inner Circle ✦
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex max-w-[320px] mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="flex-1 bg-white/8 border border-chic-blush/25 border-r-0 px-4 py-2.5 text-chic-cream text-[12px] tracking-[0.05em] placeholder:text-chic-cream/30 outline-none focus:border-chic-blush/50 transition-colors"
                  style={{ background: "rgba(255,255,255,0.05)" }}
                />
                <button
                  type="submit"
                  className="bg-chic-rose hover:bg-chic-blush border border-chic-rose hover:border-chic-blush px-4 py-2.5 text-chic-cream transition-colors duration-300 flex items-center"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
          </div>

          {/* Vertical rule */}
          <div className="hidden md:block bg-chic-blush/20 mx-8" />

          {/* Social */}
          <div className="md:text-right">
            <h4 className="text-[9px] tracking-[0.28em] uppercase text-chic-blush mb-5">Follow Along</h4>
            <ul className="space-y-3">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-[13px] text-chic-cream/60 hover:text-chic-cream transition-colors duration-200 tracking-[0.05em]"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Dotted rule */}
        <hr className="chic-dotted-rule opacity-20 mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-[10px] tracking-[0.12em] text-chic-cream/30">
          <span>© 2026 The Chic. All Rights Reserved.</span>
          <span className="italic font-serif text-chic-blush/40">Effortless confidence is always in style.</span>
          <span>Privacy · Terms</span>
        </div>
      </div>
    </footer>
  );
}
