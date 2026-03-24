import React, { useEffect, useState } from "react";
import {
  Code,
  Link,
  Cloud,
  BarChart,
  Smartphone,
  Headphones,
  CheckCircle,
  PenTool,
  TrendingUp,
  ShoppingCart,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const ICON_MAP = {
  Code: Code,
  Link: Link,
  Cloud: Cloud,
  BarChart: BarChart,
  Smartphone: Smartphone,
  HeadphonesIcon: Headphones,
  PenTool: PenTool,
  TrendingUp: TrendingUp,
  ShoppingCart: ShoppingCart,
};

export default function Services() {
  const { theme, content } = useTheme();
  const { services } = content;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById("services");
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
    <section id="services" className="py-24" style={{ background: theme.dark }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
            style={{ background: `${theme.secondary}22`, color: theme.secondary }}
          >
            What We Do
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            End-to-End Technology Services
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-base">
            Beyond our flagship products, we offer a full spectrum of digital transformation services.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => {
            const Icon = ICON_MAP[svc.icon] || Code;
            return (
              <div
                key={svc.id}
                className={`rounded-2xl p-7 border transition-all duration-500 hover:-translate-y-2 hover:shadow-xl group ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{
                  background: `${theme.light}06`,
                  borderColor: `${theme.primary}20`,
                  transitionDelay: `${i * 100}ms`,
                }}
              >
                {/* Hover glow effect */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${theme.primary}10, transparent)`,
                    boxShadow: `0 0 40px ${theme.primary}20`,
                  }}
                />
                <div className="relative z-10">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${theme.primary}22` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: theme.primary }} />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3">{svc.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed mb-5">
                    {svc.description}
                  </p>
                  <ul className="space-y-2">
                    {svc.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-xs text-white/50">
                        <CheckCircle className="w-3.5 h-3.5 shrink-0" style={{ color: theme.secondary }} />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
