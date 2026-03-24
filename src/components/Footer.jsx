import React from "react";
import { useTheme } from "../context/ThemeContext";

const LINKS = {
  Company: ["About Us", "Careers", "News", "Contact"],
  Products: ["GoBoat", "Premise Pro"],
  Services: ["Web Development", "Mobile Apps", "Cloud Solutions", "Digital Marketing"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="pt-16 pb-8" style={{ background: theme.dark }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-white text-lg"
                style={{ background: theme.primary }}
              >
                BS
              </div>
              <span className="font-bold text-white text-base">Bsys Solutions</span>
            </div>
            <p className="text-white/40 text-xs leading-relaxed mb-4">
              Your partner in digital transformation. Building innovative software solutions for businesses worldwide.
            </p>
            <div className="text-xs text-white/30">
              Kerala, India · UAE · Singapore · Qatar
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([group, items]) => (
            <div key={group}>
              <h4
                className="text-xs font-black uppercase tracking-widest mb-4"
                style={{ color: theme.primary }}
              >
                {group}
              </h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#home"
                      className="text-white/40 hover:text-white text-xs transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-white/30 text-xs">
            &copy; 2026 Bsys Solutions. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            GoBoat and Premise Pro are registered trademarks of Bsys Solutions.
          </p>
        </div>
      </div>
    </footer>
  );
}
