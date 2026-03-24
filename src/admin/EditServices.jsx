import React, { useState } from "react";
import { Plus, Trash2, Save, Edit2, X, CheckCircle } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const ICON_OPTIONS = ["Code", "Link", "Cloud", "BarChart", "Smartphone", "HeadphonesIcon"];

const EMPTY_SVC = { id: Date.now(), title: "", description: "", benefits: [""], icon: "Code" };

function ServiceForm({ service, onSave, onCancel, theme }) {
  const [form, setForm] = useState({ ...service });

  function change(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  function changeBenefit(i, val) {
    const updated = [...form.benefits];
    updated[i] = val;
    setForm((p) => ({ ...p, benefits: updated }));
  }

  const inputStyle = { background: "#0f172a", borderColor: "rgba(255,255,255,0.1)", color: "#fff" };
  const inputCls = "w-full rounded-xl px-4 py-3 text-sm text-white outline-none border transition-all";

  return (
    <div className="rounded-2xl p-6 border space-y-5" style={{ background: "#1e293b", borderColor: "rgba(255,255,255,0.08)" }}>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-white/50 mb-1.5 uppercase tracking-widest">Title</label>
          <input name="title" value={form.title} onChange={change} className={inputCls} style={inputStyle} />
        </div>
        <div>
          <label className="block text-xs font-bold text-white/50 mb-1.5 uppercase tracking-widest">Icon</label>
          <select name="icon" value={form.icon} onChange={change} className={inputCls} style={inputStyle}>
            {ICON_OPTIONS.map((ic) => (
              <option key={ic} value={ic}>{ic}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-white/50 mb-1.5 uppercase tracking-widest">Description</label>
        <textarea name="description" rows={3} value={form.description} onChange={change} className={inputCls + " resize-none"} style={inputStyle} />
      </div>

      <div>
        <label className="block text-xs font-bold text-white/50 mb-2 uppercase tracking-widest">Benefits</label>
        <div className="space-y-2">
          {form.benefits.map((b, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={b}
                onChange={(e) => changeBenefit(i, e.target.value)}
                placeholder={`Benefit ${i + 1}`}
                className={inputCls + " flex-1"}
                style={inputStyle}
              />
              <button
                onClick={() => setForm((p) => ({ ...p, benefits: p.benefits.filter((_, j) => j !== i) }))}
                className="p-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
          <button
            onClick={() => setForm((p) => ({ ...p, benefits: [...p.benefits, ""] }))}
            className="text-xs font-bold flex items-center gap-1"
            style={{ color: theme.primary }}
          >
            <Plus className="w-3.5 h-3.5" /> Add Benefit
          </button>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button onClick={() => onSave({ ...form, id: form.id || Date.now() })} className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white text-sm" style={{ background: theme.secondary }}>
          <Save className="w-4 h-4" /> Save Service
        </button>
        <button onClick={onCancel} className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white/50 text-sm hover:bg-white/5 transition-all">
          <X className="w-4 h-4" /> Cancel
        </button>
      </div>
    </div>
  );
}

export default function EditServices() {
  const { theme, content, updateContentItem } = useTheme();
  const [editingId, setEditingId] = useState(null);
  const [adding, setAdding] = useState(false);
  const [saved, setSaved] = useState(false);

  function saveService(updated) {
    const exists = content.services.find((s) => s.id === updated.id);
    const next = exists
      ? content.services.map((s) => (s.id === updated.id ? updated : s))
      : [...content.services, updated];
    updateContentItem("services", next);
    setEditingId(null);
    setAdding(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function deleteService(id) {
    if (!window.confirm("Delete this service?")) return;
    updateContentItem("services", content.services.filter((s) => s.id !== id));
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <p className="text-white/40 text-sm">Manage your service offerings.</p>
        {!adding && (
          <button onClick={() => setAdding(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-white text-sm" style={{ background: theme.primary }}>
            <Plus className="w-4 h-4" /> Add Service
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
          <ServiceForm product={{ ...EMPTY_SVC, id: Date.now() }} service={{ ...EMPTY_SVC, id: Date.now() }} onSave={saveService} onCancel={() => setAdding(false)} theme={theme} />
        </div>
      )}

      <div className="space-y-3">
        {content.services.map((svc) => (
          <div key={svc.id}>
            {editingId === svc.id ? (
              <ServiceForm service={svc} onSave={saveService} onCancel={() => setEditingId(null)} theme={theme} />
            ) : (
              <div className="rounded-2xl p-5 border flex items-center justify-between gap-4" style={{ background: "#1e293b", borderColor: "rgba(255,255,255,0.07)" }}>
                <div>
                  <div className="text-white font-bold text-sm">{svc.title}</div>
                  <div className="text-white/40 text-xs mt-0.5 line-clamp-1">{svc.description}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setEditingId(svc.id)} className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => deleteService(svc.id)} className="p-2 rounded-lg text-red-400/60 hover:text-red-400 hover:bg-red-400/10 transition-all"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
