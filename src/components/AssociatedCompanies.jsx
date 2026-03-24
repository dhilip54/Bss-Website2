import React from "react";
import { Globe } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function AssociatedCompanies() {
  const { theme, content } = useTheme();
  const { associatedCompanies } = content;

  return (
    <section className="py-20" style={{ background: theme.dark }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
            style={{ background: `${theme.primary}22`, color: theme.primary }}
          >
            Our Network
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Associated Companies
          </h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {associatedCompanies.map((co, i) => (
            <div
              key={i}
              className="rounded-2xl p-7 border text-center transition-all hover:-translate-y-1"
              style={{
                background: `${theme.light}07`,
                borderColor: `${theme.primary}20`,
              }}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: `${theme.primary}22` }}
              >
                <Globe className="w-7 h-7" style={{ color: theme.primary }} />
              </div>
              <h3 className="text-white font-bold text-base mb-1">{co.name}</h3>
              <div className="text-xs text-white/40 mb-2">{co.country}</div>
              <div
                className="inline-block px-3 py-1 rounded-full text-xs font-medium"
                style={{ background: `${theme.secondary}20`, color: theme.secondary }}
              >
                {co.focus}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
