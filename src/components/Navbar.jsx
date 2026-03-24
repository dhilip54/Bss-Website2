import React, { useState, useEffect } from "react";
import { Menu, X, Settings } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import BrandLogo from "./BrandLogo";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Technologies", href: "#technologies" },
  { label: "Products", href: "#products" },
  { label: "Clients", href: "#clients" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "News", href: "#news" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, setIsAdmin, content } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(14, 20, 32, 0.72)" : "transparent",
        boxShadow: scrolled ? "0 14px 45px rgba(0,0,0,0.35)" : "none",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#home" className="group flex items-center">
          <BrandLogo
            src={content?.logoImage}
            name={content?.brandName || "Brilliant Systems Solutions"}
            showName
            size={40}
            className="select-none"
          />
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="bss-navlink text-white/80 hover:text-white text-sm font-semibold transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA + Admin */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center px-4 py-2 rounded-xl text-sm font-extrabold text-white transition-all hover:-translate-y-0.5 bss-shimmer"
            style={{
              background: `linear-gradient(135deg, ${theme.secondary}, ${theme.primary})`,
            }}
          >
            Get Started
          </a>
          <button
            onClick={() => setIsAdmin(true)}
            className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all"
            title="Admin Panel"
          >
            <Settings className="w-5 h-5" />
          </button>
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="lg:hidden border-t border-white/10"
          style={{ background: theme.dark }}
        >
          <div className="px-4 py-4 flex flex-col gap-3">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-white/80 hover:text-white text-sm font-medium py-2 border-b border-white/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-2 px-4 py-2 rounded-lg text-sm font-semibold text-white text-center transition-all hover:scale-105"
              style={{ background: theme.secondary }}
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
