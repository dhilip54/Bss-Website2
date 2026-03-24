import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const INIT = { fullName: "", company: "", email: "", phone: "", message: "" };

function validate(f) {
  const errs = {};
  if (!f.fullName.trim()) errs.fullName = "Full name is required";
  if (!f.company.trim()) errs.company = "Company name is required";
  if (!f.email.trim()) {
    errs.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
    errs.email = "Enter a valid email address";
  }
  if (!f.phone.trim()) errs.phone = "Phone number is required";
  if (!f.message.trim()) errs.message = "Message is required";
  return errs;
}

export default function Contact() {
  const { theme, content } = useTheme();
  const { contact } = content;
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // "success" | "error"

  function change(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
  }

  function submit(e) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    // Save lead to localStorage
    const leads = JSON.parse(localStorage.getItem("bss_leads") || "[]");
    leads.push({ ...form, submittedAt: new Date().toISOString() });
    localStorage.setItem("bss_leads", JSON.stringify(leads));
    setStatus("success");
    setForm(INIT);
    setErrors({});
  }

  const inputCls =
    "w-full rounded-xl px-4 py-3 text-sm outline-none transition-all border focus:ring-2";

  return (
    <section id="contact" className="py-24" style={{ background: theme.surface }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <div>
            <div
              className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
              style={{ background: `${theme.primary}18`, color: theme.primary }}
            >
              Contact Us
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-6" style={{ color: theme.dark }}>
              Let's Talk About Your Business
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-10">
              Ready to transform your operations? Fill in the form and one of our solutions consultants will be in touch within 24 hours.
            </p>

            <div className="space-y-5">
              {[
                { icon: MapPin, label: "Office", value: contact.address },
                { icon: Mail, label: "Email", value: contact.email },
                { icon: Phone, label: "Phone", value: contact.phone },
                { icon: Mail, label: "Sales", value: contact.salesEmail },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: `${theme.primary}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: theme.primary }} />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-semibold uppercase tracking-wide">
                      {label}
                    </div>
                    <div className="text-gray-700 text-sm mt-0.5">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div
            className="rounded-3xl p-8 border shadow-xl"
            style={{ background: theme.light, borderColor: theme.border }}
          >
            {status === "success" ? (
              <div className="text-center py-10">
                <CheckCircle
                  className="w-14 h-14 mx-auto mb-4"
                  style={{ color: theme.primary }}
                />
                <h3 className="text-xl font-black mb-2" style={{ color: theme.dark }}>
                  Message Sent!
                </h3>
                <p className="text-gray-500 text-sm mb-6">
                  Thank you for reaching out. Our team will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setStatus(null)}
                  className="px-6 py-2.5 rounded-xl text-sm font-bold text-white"
                  style={{ background: theme.primary }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                {[
                  { name: "fullName", label: "Full Name", type: "text", placeholder: "John Smith" },
                  { name: "company", label: "Company Name", type: "text", placeholder: "Acme Corp" },
                  { name: "email", label: "Email Address", type: "email", placeholder: "john@acme.com" },
                  { name: "phone", label: "Phone Number", type: "tel", placeholder: "+91 98765 43210" },
                ].map(({ name, label, type, placeholder }) => (
                  <div key={name}>
                    <label
                      className="block text-xs font-bold mb-1.5"
                      style={{ color: theme.dark }}
                    >
                      {label}
                    </label>
                    <input
                      name={name}
                      type={type}
                      value={form[name]}
                      onChange={change}
                      placeholder={placeholder}
                      className={inputCls}
                      style={{
                        borderColor: errors[name] ? "#ef4444" : theme.border,
                        background: theme.surface,
                        color: theme.dark,
                        "--tw-ring-color": theme.primary,
                      }}
                    />
                    {errors[name] && (
                      <p className="flex items-center gap-1 mt-1 text-xs text-red-500">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors[name]}
                      </p>
                    )}
                  </div>
                ))}

                <div>
                  <label
                    className="block text-xs font-bold mb-1.5"
                    style={{ color: theme.dark }}
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={change}
                    placeholder="Tell us about your requirements..."
                    className={inputCls + " resize-none"}
                    style={{
                      borderColor: errors.message ? "#ef4444" : theme.border,
                      background: theme.surface,
                      color: theme.dark,
                    }}
                  />
                  {errors.message && (
                    <p className="flex items-center gap-1 mt-1 text-xs text-red-500">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2 transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-lg"
                  style={{ background: theme.secondary }}
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
