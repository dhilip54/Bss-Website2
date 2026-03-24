import React, { useState } from "react";
import { Save, Upload, CheckCircle } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function EditHero() {
  const { theme, content, updateContentItem } = useTheme();
  const [form, setForm] = useState({ ...content.hero });
  const [saved, setSaved] = useState(false);

  function change(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((p) => ({ ...p, image: reader.result }));
    };
    reader.readAsDataURL(file);
  }

  function save() {
    updateContentItem("hero", form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const inputCls =
    "w-full rounded-xl px-4 py-3 text-sm text-white outline-none border focus:border-opacity-100 transition-all";
  const inputStyle = {
    background: "#0f172a",
    borderColor: "rgba(255,255,255,0.1)",
    color: "#fff",
  };

  return (
    <div className="max-w-2xl">
      <p className="text-white/40 text-sm mb-8">
        Edit the hero section content. Changes are saved to LocalStorage instantly.
      </p>

      <div className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-xs font-bold text-white/60 mb-1.5 uppercase tracking-widest">
            Headline Title
          </label>
          <textarea
            name="title"
            rows={2}
            value={form.title}
            onChange={change}
            className={inputCls + " resize-none"}
            style={inputStyle}
          />
        </div>

        {/* Subtitle */}
        <div>
          <label className="block text-xs font-bold text-white/60 mb-1.5 uppercase tracking-widest">
            Subtitle / Description
          </label>
          <textarea
            name="subtitle"
            rows={3}
            value={form.subtitle}
            onChange={change}
            className={inputCls + " resize-none"}
            style={inputStyle}
          />
        </div>

        {/* CTA Primary */}
        <div>
          <label className="block text-xs font-bold text-white/60 mb-1.5 uppercase tracking-widest">
            Primary CTA Button Text
          </label>
          <input
            name="ctaText"
            value={form.ctaText}
            onChange={change}
            className={inputCls}
            style={inputStyle}
          />
        </div>

        {/* CTA Secondary */}
        <div>
          <label className="block text-xs font-bold text-white/60 mb-1.5 uppercase tracking-widest">
            Secondary CTA Button Text
          </label>
          <input
            name="ctaSecondary"
            value={form.ctaSecondary}
            onChange={change}
            className={inputCls}
            style={inputStyle}
          />
        </div>

        {/* Image */}
        <div>
          <label className="block text-xs font-bold text-white/60 mb-1.5 uppercase tracking-widest">
            Background Image
          </label>
          {form.image && (
            <img
              src={form.image}
              alt="Hero preview"
              className="w-full h-36 object-cover rounded-xl mb-3"
            />
          )}
          <div className="flex gap-3">
            <input
              name="image"
              value={typeof form.image === "string" && !form.image.startsWith("data:") ? form.image : ""}
              onChange={change}
              placeholder="Paste image URL..."
              className={inputCls + " flex-1"}
              style={inputStyle}
            />
            <label
              className="px-4 py-3 rounded-xl cursor-pointer text-sm font-semibold text-white flex items-center gap-2 shrink-0"
              style={{ background: theme.primary }}
            >
              <Upload className="w-4 h-4" />
              Upload
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>
          </div>
        </div>

        <button
          onClick={save}
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white text-sm transition-all hover:opacity-90"
          style={{ background: saved ? "#10b981" : theme.secondary }}
        >
          {saved ? <CheckCircle className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          {saved ? "Saved Successfully!" : "Save Hero Content"}
        </button>
      </div>
    </div>
  );
}
