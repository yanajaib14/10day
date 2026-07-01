"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type DropdownItem = { label: string; href: string };
type NavItem = { label: string; href?: string; children?: DropdownItem[] };

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    children: [
      { label: "Kitchen Remodel", href: "/kitchen-remodel" },
      { label: "Bath Remodel", href: "/bathroom-remodel" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Our Projects", href: "/portfolio" },
  {
    label: "Resources",
    children: [
      { label: "FAQs", href: "/faq" },
      { label: "Financing", href: "/financing" },
      { label: "Blog / Advice", href: "/blog" },
      { label: "Collections", href: "/collections" },
    ],
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="h-10 bg-[#1C1C1C] flex justify-between items-center px-8">
        <span className="text-white text-xs opacity-70" style={{ fontFamily: "var(--font-manrope)" }}>
          (360) 557-3444 · office@10daykitchens.com
        </span>
        <div className="flex gap-6">
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-xs opacity-70 hover:opacity-100 transition-opacity"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Instagram
          </a>
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-xs opacity-70 hover:opacity-100 transition-opacity"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Facebook
          </a>
        </div>
      </div>

      <nav
        className={`flex justify-between items-center py-4 px-8 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.08)]"
            : "bg-transparent"
        }`}
      >
        <Link href="/">
          <img src="/images/logo.webp" alt="10 Day Kitchens" className="h-9 w-auto" />
        </Link>

        <ul className="hidden md:flex gap-6 list-none m-0 p-0 items-center">
          {navItems.map((item) => (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              {item.href ? (
                <a
                  href={item.href}
                  className={`text-[13px] font-medium uppercase tracking-[0.1em] transition-colors duration-300 ${
                    scrolled ? "text-[#444444] hover:text-[#111111]" : "text-white/85 hover:text-white"
                  }`}
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {item.label}
                </a>
              ) : (
                <button
                  className={`text-[13px] font-medium uppercase tracking-[0.1em] transition-colors duration-300 flex items-center gap-1 bg-transparent border-0 p-0 cursor-pointer ${
                    scrolled ? "text-[#444444] hover:text-[#111111]" : "text-white/85 hover:text-white"
                  }`}
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {item.label}
                  <svg
                    className={`w-3 h-3 opacity-60 transition-transform duration-200 ${openMenu === item.label ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              )}

              {item.children && openMenu === item.label && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 min-w-[200px]">
                  <div className="bg-white rounded-xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] overflow-hidden border border-[rgba(0,0,0,0.06)]">
                    {item.children.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        className="block px-5 py-3 text-[13px] font-medium text-[#444] hover:text-[#111] hover:bg-[#F7FAF5] transition-colors border-b border-[rgba(0,0,0,0.05)] last:border-0"
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        <a
          href="/contact"
          className="bg-[#5DBB46] text-white rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-[#4aa836] transition-all shadow-[0_2px_12px_rgba(93,187,70,0.30)] inline-block"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          Contact Us
        </a>
      </nav>
    </header>
  );
}
