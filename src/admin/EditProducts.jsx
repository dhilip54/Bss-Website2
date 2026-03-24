import React, { useState } from "react";
import { Plus, Trash2, Save, Edit2, CheckCircle, Upload, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const EMPTY = {
  id: Date.now(),
  title: "",
  tagline: "",
  description: "",
  features: [""],
  benefits: [""],
  image: "",
};

function ProductForm({ product, onSave, onCancel, theme }) {
  const [form, setForm] = useState({ ...product });

  function change(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  function changeListItem(field, index, value) {
    const updated = [...form[field]];
    updated[index] = value;
    setForm((p) => ({ ...p, [field]: updated }));
  }

  function addListItem(field) {
    setForm((p) => ({ ...p, [field]: [...p[field], ""] }));
  }

  function removeListItem(field, index) {
    setForm((p) => ({ ...p, [field]: p[field].filter((_, i) => i !== index) }));
  }

  function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setForm((p) => ({ ...p, image: reader.result }));
    reader.readAsDataURL(file);
  }

  const inputStyle = {
    background: "#0f172a",
    borderColor: "rgba(255,255,255,0.1)",
    color: "#fff",
  };
  const inputCls = "w-full rounded-xl px-4 py-3 text-sm text-white outline-none border transition-all";

  return (
    <div
      className="rounded-2xl p-6 border space-y-5"
      style={{ background: "#1e293b", borderColor: "rgba(255,255,255,0.08)" }}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        {[
          { name: "title", label: "Product Title" },
          { name: "tagline", label: "Tagline" },
        ].map(({ name, label }) => (
          <div key={name}>
            <label className="block text-xs font-bold text-white/50 mb-1.5 uppercase tracking-widest">
              {label}
            </label>
            <input name={name} value={form[name]} onChange={change} className={inputCls} style={inputStyle} />
          </div>
        ))}
      </div>

      <div>
        <label className="block text-xs font-bold text-white/50 mb-1.5 uppercase tracking-widest">
          Description
        </label>
        <textarea
          name="description"
          rows={3}
          value={form.description}
          onChange={change}
          className={inputCls + " resize-none"}
          style={inputStyle}
        />
      </div>

      {["features", "benefits"].map((field) => (
        <div key={field}>
          <label className="block text-xs font-bold text-white/50 mb-2 uppercase tracking-widest">
            {field.charAt(0).toUpperCase() + field.slice(1)}
          </label>
          <div className="space-y-2">
            {form[field].map((item, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={item}
                  onChange={(e) => changeListItem(field, i, e.target.value)}
                  placeholder={`${field.slice(0, -1)} ${i + 1}`}
                  className={inputCls + " flex-1"}
                  style={inputStyle}
                />
                <button
                  onClick={() => removeListItem(field, i)}
                  className="p-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button
              onClick={() => addListItem(field)}
              className="text-xs font-bold flex items-center gap-1 transition-all hover:opacity-80"
              style={{ color: theme.primary }}
            >
              <Plus className="w-3.5 h-3.5" />
              Add {field === "features" ? "Feature" : "Benefit"}
            </button>
          </div>
        </div>
      ))}

      {/* Image */}
      <div>
        <label className="block text-xs font-bold text-white/50 mb-1.5 uppercase tracking-widest">
          Product Image
        </label>
        {form.image && (
          <img src={form.image} alt="preview" className="w-full h-28 object-cover rounded-xl mb-2" />
        )}
        <div className="flex gap-2">
          <input
            name="image"
            value={typeof form.image === "string" && !form.image.startsWith("data:") ? form.image : ""}
            onChange={change}
            placeholder="Image URL..."
            className={inputCls + " flex-1"}
            style={inputStyle}
          />
          <label
            className="px-3 py-2 rounded-xl cursor-pointer text-white flex items-center gap-1 text-xs font-bold shrink-0"
            style={{ background: theme.primary }}
          >
            <Upload className="w-3.5 h-3.5" />
            Upload
            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          </label>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          onClick={() => onSave({ ...form, id: form.id || Date.now() })}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white text-sm"
          style={{ background: theme.secondary }}
        >
          <Save className="w-4 h-4" /> Save Product
        </button>
        <button
          onClick={onCancel}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white/50 text-sm hover:bg-white/5 transition-all"
        >
          <X className="w-4 h-4" /> Cancel
        </button>
      </div>
    </div>
  );
}

export default function EditProducts() {
  const { theme, content, updateContentItem } = useTheme();
  const [editingId, setEditingId] = useState(null);
  const [adding, setAdding] = useState(false);
  const [saved, setSaved] = useState(false);

  function saveProduct(updated) {
    const exists = content.products.find((p) => p.id === updated.id);
    const next = exists
      ? content.products.map((p) => (p.id === updated.id ? updated : p))
      : [...content.products, updated];
    updateContentItem("products", next);
    setEditingId(null);
    setAdding(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function deleteProduct(id) {
    if (!window.confirm("Delete this product?")) return;
    updateContentItem(
      "products",
      content.products.filter((p) => p.id !== id)
    );
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <p className="text-white/40 text-sm">Manage your product catalogue.</p>
        {!adding && (
          <button
            onClick={() => setAdding(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-white text-sm"
            style={{ background: theme.primary }}
          >
            <Plus className="w-4 h-4" /> Add Product
          </button>
        )}
      </div>

      {saved && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-4 text-sm font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20">
          <CheckCircle className="w-4 h-4" /> Product saved successfully
        </div>
      )}

      {adding && (
        <div className="mb-6">
          <ProductForm
            product={{ ...EMPTY, id: Date.now() }}
            onSave={saveProduct}
            onCancel={() => setAdding(false)}
            theme={theme}
          />
        </div>
      )}

      <div className="space-y-4">
        {content.products.map((product) => (
          <div key={product.id}>
            {editingId === product.id ? (
              <ProductForm
                product={product}
                onSave={saveProduct}
                onCancel={() => setEditingId(null)}
                theme={theme}
              />
            ) : (
              <div
                className="rounded-2xl p-5 border flex items-center justify-between gap-4"
                style={{
                  background: "#1e293b",
                  borderColor: "rgba(255,255,255,0.07)",
                }}
              >
                <div className="flex items-center gap-4">
                  {product.image && (
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-16 h-12 object-cover rounded-lg"
                    />
                  )}
                  <div>
                    <div className="text-white font-bold">{product.title}</div>
                    <div className="text-white/40 text-xs mt-0.5">{product.tagline}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingId(product.id)}
                    className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteProduct(product.id)}
                    className="p-2 rounded-lg text-red-400/60 hover:text-red-400 hover:bg-red-400/10 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
