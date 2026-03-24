import React, { useState } from "react";
import { Save, RotateCcw, CheckCircle } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { defaultTheme } from "../data/theme";

const COLOR_FIELDS = [
  { key: "primary", label: "Primary Color", desc: "Main brand color — used in buttons, headings, icons" },
  { key: "secondary", label: "Secondary / Accent Color", desc: "CTA buttons, highlights, badges" },
  { key: "dark", label: "Dark Background", desc: "Dark sections, navbar, footer" },
  { key: "light", label: "Light / White", desc: "Cards, form backgrounds, light sections" },
  { key: "surface", label: "Surface Color", desc: "Alternating section background" },
  { key: "border", label: "Border Color", desc: "Card borders, dividers" },
];

export default function EditTheme() {
  const { theme, updateTheme } = useTheme();
  const [local, setLocal] = useState({ ...theme });
  const [saved, setSaved] = useState(false);

  function change(key, value) {
    setLocal((p) => ({ ...p, [key]: value }));
  }

  function save() {
    updateTheme(local);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function reset() {
    setLocal({ ...defaultTheme });
    updateTheme({ ...defaultTheme });
  }

  return (
    <div className="max-w-2xl">
      <p className="text-white/40 text-sm mb-8">
        Change colors here and the entire website updates automatically. Colors are saved to LocalStorage.
      </p>

      {saved && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-6 text-sm font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20">
          <CheckCircle className="w-4 h-4" /> Theme saved — entire site updated!
        </div>
      )}

      <div className="space-y-5">
        {COLOR_FIELDS.map(({ key, label, desc }) => (
          <div
            key={key}
            className="rounded-2xl p-5 border flex items-center justify-between gap-6"
            style={{ background: "#1e293b", borderColor: "rgba(255,255,255,0.07)" }}
          >
            <div className="flex-1">
              <div className="text-white font-bold text-sm mb-0.5">{label}</div>
              <div className="text-white/35 text-xs">{desc}</div>
              <div className="text-white/50 text-xs font-mono mt-1">{local[key]}</div>
            </div>
            <div className="flex items-center gap-3">
              {/* Preview swatch */}
              <div
                className="w-10 h-10 rounded-xl border border-white/10 shadow-inner"
                style={{ background: local[key] }}
              />
              <input
                type="color"
                value={local[key]}
                onChange={(e) => change(key, e.target.value)}
                className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0.5 bg-transparent"
                style={{ colorScheme: "dark" }}
              />
              <input
                type="text"
                value={local[key]}
                onChange={(e) => change(key, e.target.value)}
                className="w-28 rounded-xl px-3 py-2 text-xs font-mono text-white outline-none border"
                style={{
                  background: "#0f172a",
                  borderColor: "rgba(255,255,255,0.1)",
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Live preview bar */}
      <div className="mt-8 rounded-2xl overflow-hidden border" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
        <div className="px-5 py-3 text-xs font-bold text-white/50 uppercase tracking-widest" style={{ background: "#1e293b" }}>
          Live Preview
        </div>
        <div className="p-5 flex flex-wrap gap-3" style={{ background: local.dark }}>
          <div className="px-4 py-2 rounded-lg text-white text-xs font-bold" style={{ background: local.primary }}>
            Primary Button
          </div>
          <div className="px-4 py-2 rounded-lg text-white text-xs font-bold" style={{ background: local.secondary }}>
            Secondary Button
          </div>
          <div className="px-4 py-2 rounded-lg text-xs font-bold border" style={{ background: local.surface, color: local.dark, borderColor: local.border }}>
            Card Surface
          </div>
          <div className="px-4 py-2 rounded-lg text-xs font-bold" style={{ background: local.light, color: local.dark }}>
            Light / White
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={save}
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white text-sm transition-all hover:opacity-90"
          style={{ background: local.secondary }}
        >
          <Save className="w-4 h-4" />
          Apply Theme to Website
        </button>
        <button
          onClick={reset}
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white/60 text-sm hover:bg-white/5 hover:text-white transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          Reset to Default
        </button>
      </div>
    </div>
  );
}
