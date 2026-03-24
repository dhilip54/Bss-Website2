import React from "react";
import { Calendar, ArrowRight } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function News() {
  const { theme, content } = useTheme();
  const { news } = content;

  return (
    <section id="news" className="py-24" style={{ background: theme.dark }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div
              className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
              style={{ background: `${theme.secondary}22`, color: theme.secondary }}
            >
              Newsroom
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white">
              Latest from BSS
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {news.map((item, i) => (
            <article
              key={item.id}
              className={`rounded-2xl overflow-hidden border transition-all hover:-translate-y-1 hover:shadow-xl ${i === 0 ? "md:col-span-1" : ""}`}
              style={{
                background: `${theme.light}06`,
                borderColor: `${theme.primary}20`,
              }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to top, ${theme.dark}99, transparent)`,
                  }}
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-white/40 mb-3">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(item.date)}
                </div>
                <h3 className="text-white font-bold text-base leading-snug mb-3">
                  {item.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed line-clamp-3">
                  {item.description}
                </p>
                <button
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold transition-all hover:gap-2"
                  style={{ color: theme.secondary }}
                >
                  Read More <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
