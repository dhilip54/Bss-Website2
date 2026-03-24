import React from "react";
import { Package, Wrench, MessageSquare, Newspaper, Users, TrendingUp } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Dashboard() {
  const { theme, content, setAdminPage } = useTheme();
  const leads = JSON.parse(localStorage.getItem("bss_leads") || "[]");

  const cards = [
    { label: "Products", value: content.products.length, icon: Package, page: "products", color: theme.primary },
    { label: "Services", value: content.services.length, icon: Wrench, page: "services", color: theme.secondary },
    { label: "Testimonials", value: content.testimonials.length, icon: MessageSquare, page: "testimonials", color: "#8b5cf6" },
    { label: "News Articles", value: content.news.length, icon: Newspaper, page: "news", color: "#0ea5e9" },
    { label: "Leads Received", value: leads.length, icon: Users, page: null, color: "#f59e0b" },
    { label: "Career Openings", value: content.careers.openings.length, icon: TrendingUp, page: null, color: "#10b981" },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="text-white text-2xl font-black">Welcome Back</h2>
        <p className="text-white/40 text-sm mt-1">
          Manage your BSS website content from here. All changes save instantly.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        {cards.map(({ label, value, icon: Icon, page, color }) => (
          <div
            key={label}
            onClick={() => page && setAdminPage(page)}
            className={`rounded-2xl p-6 border transition-all ${page ? "cursor-pointer hover:-translate-y-0.5 hover:shadow-lg" : ""}`}
            style={{
              background: "#1e293b",
              borderColor: "rgba(255,255,255,0.07)",
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `${color}22` }}
              >
                <Icon className="w-5 h-5" style={{ color }} />
              </div>
              <span
                className="text-2xl font-black"
                style={{ color }}
              >
                {value}
              </span>
            </div>
            <div className="text-white/70 font-semibold text-sm">{label}</div>
            {page && (
              <div className="text-white/30 text-xs mt-1">Click to manage</div>
            )}
          </div>
        ))}
      </div>

      {/* Recent Leads */}
      {leads.length > 0 && (
        <div
          className="rounded-2xl border overflow-hidden"
          style={{ background: "#1e293b", borderColor: "rgba(255,255,255,0.07)" }}
        >
          <div className="px-6 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
            <h3 className="text-white font-bold">Recent Leads</h3>
          </div>
          <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            {leads.slice(-5).reverse().map((lead, i) => (
              <div key={i} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <div className="text-white text-sm font-semibold">{lead.fullName}</div>
                  <div className="text-white/40 text-xs">{lead.company} · {lead.email}</div>
                </div>
                <div className="text-white/30 text-xs">
                  {new Date(lead.submittedAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
