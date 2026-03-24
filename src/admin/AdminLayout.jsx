import React from "react";
import {
  LayoutDashboard,
  Image,
  Package,
  Wrench,
  MessageSquare,
  Newspaper,
  Palette,
  X,
  LogOut,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "hero", label: "Hero Section", icon: Image },
  { id: "products", label: "Products", icon: Package },
  { id: "services", label: "Services", icon: Wrench },
  { id: "testimonials", label: "Testimonials", icon: MessageSquare },
  { id: "news", label: "News", icon: Newspaper },
  { id: "theme", label: "Theme Colors", icon: Palette },
];

export default function AdminLayout({ children }) {
  const { theme, adminPage, setAdminPage, setIsAdmin } = useTheme();

  return (
    <div className="min-h-screen flex" style={{ background: "#0f172a" }}>
      {/* Sidebar */}
      <aside
        className="w-64 shrink-0 flex flex-col border-r"
        style={{ background: "#1e293b", borderColor: "rgba(255,255,255,0.07)" }}
      >
        <div
          className="flex items-center gap-3 px-6 py-5 border-b"
          style={{ borderColor: "rgba(255,255,255,0.07)" }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-white"
            style={{ background: theme.primary }}
          >
            B
          </div>
          <div>
            <div className="text-white font-bold text-sm">BSS Admin</div>
            <div className="text-white/30 text-xs">Content Manager</div>
          </div>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setAdminPage(id)}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
              style={
                adminPage === id
                  ? { background: theme.primary, color: "#fff" }
                  : { color: "rgba(255,255,255,0.5)" }
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </nav>

        <div className="px-3 pb-5 space-y-2">
          <button
            onClick={() => setIsAdmin(false)}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-white/40 hover:text-white hover:bg-white/5 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Back to Site
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen">
        <header
          className="flex items-center justify-between px-8 py-4 border-b"
          style={{
            background: "#1e293b",
            borderColor: "rgba(255,255,255,0.07)",
          }}
        >
          <h1 className="text-white font-black text-lg">
            {NAV_ITEMS.find((n) => n.id === adminPage)?.label || "Admin"}
          </h1>
          <button
            onClick={() => setIsAdmin(false)}
            className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </header>
        <main className="flex-1 p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
