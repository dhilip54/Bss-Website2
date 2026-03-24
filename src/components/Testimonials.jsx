import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Testimonials() {
  const { theme, content } = useTheme();
  const { testimonials } = content;
  const [idx, setIdx] = useState(0);

  const prev = () => setIdx((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setIdx((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  const t = testimonials[idx];

  return (
    <section id="testimonials" className="py-24" style={{ background: theme.surface }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
            style={{ background: `${theme.primary}18`, color: theme.primary }}
          >
            Success Stories
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-4" style={{ color: theme.dark }}>
            What Our Clients Say
          </h2>
        </div>

        {/* Card */}
        <div
          className="relative rounded-3xl p-8 md:p-14 border shadow-xl text-center"
          style={{ background: theme.light, borderColor: theme.border }}
        >
          <Quote
            className="w-12 h-12 mx-auto mb-6 opacity-20"
            style={{ color: theme.primary }}
          />

          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto mb-10 italic">
            "{t.feedback}"
          </p>

          <div className="flex items-center justify-center gap-4">
            <img
              src={t.photo}
              alt={t.clientName}
              className="w-14 h-14 rounded-full object-cover border-4"
              style={{ borderColor: theme.primary }}
            />
            <div className="text-left">
              <div className="font-black text-base" style={{ color: theme.dark }}>
                {t.clientName}
              </div>
              <div className="text-sm text-gray-500">
                {t.designation} — {t.company}
              </div>
            </div>
          </div>

          {/* Nav buttons */}
          <div className="flex justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all hover:scale-105"
              style={{ borderColor: theme.primary, color: theme.primary }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className="w-2 h-2 rounded-full mt-4 transition-all"
                style={{ background: i === idx ? theme.primary : theme.border }}
              />
            ))}
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all hover:scale-105"
              style={{ borderColor: theme.primary, color: theme.primary }}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
