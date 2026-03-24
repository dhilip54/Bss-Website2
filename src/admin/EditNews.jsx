import React, { useState } from "react";
import { Plus, Trash2, Save, Edit2, X, CheckCircle, Upload } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const EMPTY = { id: Date.now(), title: "", date: "", description: "", image: "" };

function NewsForm({ item, onSave, onCancel, theme }) {
  const [form, setForm] = useState({ ...item });

  function change(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setForm((p) => ({ ...p, image: reader.result }));
    reader.readAsDataURL(file);
  }

  const inputStyle = { background: "#0f172a", borderColor: "rgba(255,255,255,0.1)", color: "#fff" };
  const inputCls = "w-full rounded-xl px-4 py-3 text-sm text-white outline-none border transition-all";

  return (
    <div className="rounded-2xl p-6 border space-y-4" style={{ background: "#1e293b", borderColor: "rgba(255,255,255,0.08)" }}>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-white/50 mb-1.5 uppercase tracking-widest">Title</label>
          <input name="title" value={form.title} onChange={change} className={inputCls} style={inputStyle} />
        </div>
        <div>
          <label className="block text-xs font-bold text-white/50 mb-1.5 uppercase tracking-widest">Date</label>
          <input name="date" type="date" value={form.date} onChange={change} className={inputCls} style={inputStyle} />
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-white/50 mb-1.5 uppercase tracking-widest">Description</label>
        <textarea name="description" rows={4} value={form.description} onChange={change} className={inputCls + " resize-none"} style={inputStyle} />
      </div>
      <div>
        <label className="block text-xs font-bold text-white/50 mb-1.5 uppercase tracking-widest">Image</label>
        {form.image && <img src={form.image} alt="preview" className="w-full h-28 object-cover rounded-xl mb-2" />}
        <div className="flex gap-2">
          <input name="image" value={typeof form.image === "string" && !form.image.startsWith("data:") ? form.image : ""} onChange={change} placeholder="Image URL..." className={inputCls + " flex-1"} style={inputStyle} />
          <label className="px-3 py-2 rounded-xl cursor-pointer text-white flex items-center gap-1 text-xs font-bold shrink-0" style={{ background: theme.primary }}>
            <Upload className="w-3.5 h-3.5" />
            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          </label>
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button onClick={() => onSave({ ...form, id: form.id || Date.now() })} className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white text-sm" style={{ background: theme.secondary }}>
          <Save className="w-4 h-4" /> Save Article
        </button>
        <button onClick={onCancel} className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white/50 text-sm hover:bg-white/5 transition-all">
          <X className="w-4 h-4" /> Cancel
        </button>
      </div>
    </div>
  );
}

export default function EditNews() {
  const { theme, content, updateContentItem } = useTheme();
  const [editingId, setEditingId] = useState(null);
  const [adding, setAdding] = useState(false);
  const [saved, setSaved] = useState(false);

  function saveNews(updated) {
    const exists = content.news.find((n) => n.id === updated.id);
    const next = exists
      ? content.news.map((n) => (n.id === updated.id ? updated : n))
      : [...content.news, updated];
    updateContentItem("news", next);
    setEditingId(null);
    setAdding(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function del(id) {
    if (!window.confirm("Delete this article?")) return;
    updateContentItem("news", content.news.filter((n) => n.id !== id));
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <p className="text-white/40 text-sm">Manage news and announcements.</p>
        {!adding && (
          <button onClick={() => setAdding(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-white text-sm" style={{ background: theme.primary }}>
            <Plus className="w-4 h-4" /> Add Article
          </button>
        )}
      </div>
      {saved && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-4 text-sm font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20">
          <CheckCircle className="w-4 h-4" /> Saved
        </div>
      )}
      {adding && (
        <div className="mb-6">
          <NewsForm item={{ ...EMPTY, id: Date.now() }} onSave={saveNews} onCancel={() => setAdding(false)} theme={theme} />
        </div>
      )}
      <div className="space-y-3">
        {content.news.map((item) => (
          <div key={item.id}>
            {editingId === item.id ? (
              <NewsForm item={item} onSave={saveNews} onCancel={() => setEditingId(null)} theme={theme} />
            ) : (
              <div className="rounded-2xl p-5 border flex items-center justify-between gap-4" style={{ background: "#1e293b", borderColor: "rgba(255,255,255,0.07)" }}>
                <div className="flex items-center gap-3">
                  {item.image && <img src={item.image} alt={item.title} className="w-16 h-12 object-cover rounded-lg" />}
                  <div>
                    <div className="text-white font-bold text-sm line-clamp-1">{item.title}</div>
                    <div className="text-white/40 text-xs mt-0.5">{item.date}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setEditingId(item.id)} className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => del(item.id)} className="p-2 rounded-lg text-red-400/60 hover:text-red-400 hover:bg-red-400/10 transition-all"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
