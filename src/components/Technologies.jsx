import React, { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";

export default function Technologies() {
  const { theme, content } = useTheme();
  const { technologies } = content;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById("technologies");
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

  return (
    <section id="technologies" className="py-24 relative overflow-hidden" style={{ background: theme.surface }}>
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(${theme.primary} 1px, transparent 1px)`,
          backgroundSize: "30px 30px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
            style={{ background: `${theme.primary}18`, color: theme.primary }}
          >
            Our Tech Stack
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Technologies We Use
          </h2>
          <p className="text-white/65 max-w-2xl mx-auto">
            We leverage cutting-edge technologies to build robust, scalable, and high-performance solutions for your business.
          </p>
        </div>

        {/* Technologies grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {technologies.map((tech, idx) => (
            <div
              key={tech.id}
              className={`group relative rounded-2xl p-4 border text-center transition-all duration-500 hover:scale-110 hover:-translate-y-2 cursor-pointer ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{
                background: theme.dark,
                borderColor: theme.border,
                transitionDelay: `${idx * 50}ms`,
              }}
            >
              {/* Hover glow effect */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary}30, transparent)`,
                  boxShadow: `0 0 30px ${theme.primary}40`,
                }}
              />
              
              {/* Tech logo */}
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                  <img 
                    src={tech.logo} 
                    alt={tech.name}
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  {/* Fallback initial */}
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-bold hidden"
                    style={{ 
                      background: `${theme.primary}20`,
                      color: theme.primary,
                    }}
                  >
                    {tech.name.charAt(0)}
                  </div>
                </div>
                <h3 className="text-white font-semibold text-sm">{tech.name}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Tech categories */}
        <div className={`mt-16 grid md:grid-cols-3 gap-8 transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {[
            {
              title: "Frontend",
              techs: ["React", "Angular", "Vue.js"],
              icon: "🎨",
            },
            {
              title: "Backend",
              techs: ["Node.js", "Python", "MongoDB", "MySQL"],
              icon: "⚙️",
            },
            {
              title: "Cloud & Mobile",
              techs: ["AWS", "Azure", "Google Cloud", "Flutter", "React Native"],
              icon: "☁️",
            },
          ].map((category, idx) => (
            <div
              key={idx}
              className="rounded-2xl p-6 border"
              style={{
                background: `${theme.primary}08`,
                borderColor: theme.border,
              }}
            >
              <div className="text-3xl mb-4">{category.icon}</div>
              <h3 className="text-white font-bold text-lg mb-3">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.techs.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ background: `${theme.primary}20`, color: theme.primary }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
