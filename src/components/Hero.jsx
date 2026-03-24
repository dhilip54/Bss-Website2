import React, { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import ParticleMesh from "./fx/ParticleMesh";

function Counter({ end, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
}

export default function Hero() {
  const { theme, content } = useTheme();
  const { hero } = content;
  const [visible, setVisible] = useState(false);
  const [spot, setSpot] = useState({ x: 60, y: 35 });

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bss-hero"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setSpot({ x, y });
      }}
      style={{
        ["--spot-x"]: `${spot.x}%`,
        ["--spot-y"]: `${spot.y}%`,
      }}
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${hero.image})` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${theme.dark}F0 0%, ${theme.primary}99 50%, ${theme.dark}E0 100%)`,
        }}
      />

      {/* Premium glow + particle mesh */}
      <div className="absolute inset-0 bss-aurora" aria-hidden="true" />
      <ParticleMesh opacity={0.18} density={56} linkDistance={130} speed={0.28} />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(${theme.light}20 1px, transparent 1px), linear-gradient(90deg, ${theme.light}20 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-8 border transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{
            background: `${theme.primary}22`,
            borderColor: `${theme.primary}55`,
            color: theme.light,
          }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: theme.secondary }}
          />
          Innovative Software Solutions
        </div>

        {/* Headline */}
        <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6 tracking-tight transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {hero.title.split(" ").slice(0, 3).join(" ")}
          <br />
          <span style={{ color: theme.secondary }}>
            {hero.title.split(" ").slice(3).join(" ")}
          </span>
        </h1>

        <p className={`text-white/75 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {hero.subtitle}
        </p>

        {/* CTAs */}
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <a
            href="#products"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-extrabold text-white text-base transition-all hover:-translate-y-1 shadow-2xl bss-shimmer"
            style={{ background: `linear-gradient(135deg, ${theme.secondary}, ${theme.primary})` }}
          >
            {hero.ctaText}
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-extrabold text-white text-base border transition-all hover:bg-white/10"
            style={{ borderColor: "rgba(255,255,255,0.28)" }}
          >
            {hero.ctaSecondary}
          </a>
        </div>

        {/* Stats row */}
        <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {[
            { value: <Counter end={500} suffix="+" />, label: "Clients Served" },
            { value: <Counter end={1000} suffix="+" />, label: "Projects Completed" },
            { value: <Counter end={10} suffix="+" />, label: "Years Experience" },
            { value: <Counter end={25} suffix="+" />, label: "Countries" },
          ].map((s, idx) => (
            <div
              key={idx}
              className="rounded-2xl p-4 border border-white/10 backdrop-blur-sm hover:scale-105 transition-transform duration-300"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              <div className="text-3xl font-black text-white" style={{ color: theme.secondary }}>
                {s.value}
              </div>
              <div className="text-white/60 text-xs mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white animate-bounce"
      >
        <ChevronDown className="w-7 h-7" />
      </a>
    </section>
  );
}
