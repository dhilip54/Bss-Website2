import React from "react";
import { Briefcase, MapPin, Clock } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Careers() {
  const { theme, content } = useTheme();
  const { careers } = content;

  return (
    <section id="careers" className="py-24" style={{ background: theme.surface }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
            style={{ background: `${theme.primary}18`, color: theme.primary }}
          >
            Careers
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-4" style={{ color: theme.dark }}>
            {careers.title}
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">{careers.description}</p>
        </div>

        <div className="space-y-4">
          {careers.openings.map((job, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl p-6 border transition-all hover:shadow-lg"
              style={{
                background: theme.light,
                borderColor: theme.border,
              }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${theme.primary}15` }}
                >
                  <Briefcase className="w-5 h-5" style={{ color: theme.primary }} />
                </div>
                <div>
                  <h3 className="font-bold text-base" style={{ color: theme.dark }}>
                    {job.role}
                  </h3>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {job.dept}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {job.type}
                    </span>
                  </div>
                </div>
              </div>
              <a
                href="#contact"
                className="shrink-0 px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90"
                style={{ background: theme.primary }}
              >
                Apply Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
