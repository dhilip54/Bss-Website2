import React, { useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function About() {
  const { theme, content } = useTheme();
  const { about } = content;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById("about");
      if (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.75) {
          setVisible(true);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const stats = [
    { value: `${about.founded}`, label: "Founded" },
    { value: about.clients, label: "Happy Clients" },
    { value: about.projects, label: "Projects" },
    { value: about.countries, label: "Countries" },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden" style={{ background: theme.dark }}>
      {/* Accent blob */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-5"
        style={{ background: theme.primary }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative">
            <div
              className="absolute -inset-4 rounded-3xl opacity-20"
              style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
            />
            <img
              src={about.image}
              alt="BSS Team"
              className="relative rounded-2xl w-full object-cover aspect-video shadow-2xl"
            />
            {/* Floating card */}
            <div
              className="absolute -bottom-6 -right-6 rounded-2xl px-6 py-4 shadow-2xl border"
              style={{
                background: theme.surface,
                borderColor: theme.border,
              }}
            >
              <div className="text-4xl font-black" style={{ color: theme.primary }}>
                {about.founded}
              </div>
              <div className="text-xs text-gray-500 font-medium">Year Founded</div>
            </div>
          </div>

          {/* Text side */}
          <div>
            <div
              className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
              style={{ background: `${theme.primary}18`, color: theme.primary }}
            >
              {about.tagline}
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">
              {about.title}
            </h2>
            <p className="text-white/65 text-base leading-relaxed mb-6">
              {about.description}
            </p>
            <div
              className="border-l-4 pl-5 py-2 mb-8 rounded-r-lg"
              style={{
                borderColor: theme.secondary,
                background: `${theme.secondary}10`,
              }}
            >
              <p className="text-white/75 italic text-sm leading-relaxed">
                {about.mission}
              </p>
            </div>

            {/* Stats */}
            <div className={`grid grid-cols-2 sm:grid-cols-4 gap-4 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              {stats.map((s, idx) => (
                <div
                  key={s.label}
                  className="rounded-xl p-4 text-center border hover:scale-105 transition-transform duration-300"
                  style={{
                    background: `${theme.primary}12`,
                    borderColor: `${theme.primary}25`,
                  }}
                >
                  <div className="text-2xl font-black" style={{ color: theme.secondary }}>
                    {s.value}
                  </div>
                  <div className="text-white/50 text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
