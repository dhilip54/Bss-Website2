import React, { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";

export default function Clients() {
  const { theme, content } = useTheme();
  const { clients } = content;
  const [visible, setVisible] = useState(false);
  const getInitials = (name) =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById("clients");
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
    <section id="clients" className="py-24 relative overflow-hidden" style={{ background: theme.dark }}>
      {/* Background gradient */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(ellipse at center top, ${theme.primary}20 0%, transparent 70%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
            style={{ background: `${theme.secondary}18`, color: theme.secondary }}
          >
            Our Partners
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Happy Clients
          </h2>
          <p className="text-white/65 max-w-2xl mx-auto">
            We have had the privilege of working with leading brands across various industries.
          </p>
        </div>

        {/* Clients grid */}
        <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {clients.map((client, idx) => (
            <div
              key={client.id}
              className="group relative rounded-2xl p-4 border flex items-center justify-center transition-all duration-500 hover:scale-[1.04] cursor-pointer min-h-[120px] shadow-[0_18px_45px_rgba(0,0,0,0.22)]"
              style={{
                background: "#F7FAFC",
                borderColor: "rgba(255,255,255,0.08)",
              }}
            >
              {/* Hover effect */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary}20, transparent)`,
                }}
              />
              
              <div className="relative z-10 text-center w-full">
                {/* Logo */}
                <div className="w-16 h-16 mx-auto mb-2 flex items-center justify-center">
                  <img 
                    src={client.logo} 
                    alt={client.name}
                    className="max-w-full max-h-full object-contain"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  {/* Fallback logo */}
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-lg font-bold hidden"
                    style={{ 
                      background: "rgba(47, 158, 126, 0.12)",
                      color: theme.primary,
                    }}
                  >
                    {getInitials(client.name)}
                  </div>
                </div>
                <h3 className="text-slate-600 font-semibold text-xs">{client.name}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Stats banner */}
        <div className={`mt-16 rounded-3xl p-8 border transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{
            background: `linear-gradient(135deg, ${theme.primary}15, ${theme.secondary}15)`,
            borderColor: theme.border,
          }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Happy Clients" },
              { value: "1000+", label: "Projects Delivered" },
              { value: "25+", label: "Countries Served" },
              { value: "98%", label: "Client Satisfaction" },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-3xl md:text-4xl font-black text-white mb-1" style={{ color: theme.secondary }}>
                  {stat.value}
                </div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
