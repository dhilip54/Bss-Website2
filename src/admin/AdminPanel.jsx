import React from "react";
import AdminLayout from "./AdminLayout";
import Dashboard from "./Dashboard";
import EditHero from "./EditHero";
import EditProducts from "./EditProducts";
import EditServices from "./EditServices";
import EditTestimonials from "./EditTestimonials";
import EditNews from "./EditNews";
import EditTheme from "./EditTheme";
import { useTheme } from "../context/ThemeContext";

export default function AdminPanel() {
  const { adminPage } = useTheme();

  function renderPage() {
    switch (adminPage) {
      case "hero":
        return <EditHero />;
      case "products":
        return <EditProducts />;
      case "services":
        return <EditServices />;
      case "testimonials":
        return <EditTestimonials />;
      case "news":
        return <EditNews />;
      case "theme":
        return <EditTheme />;
      default:
        return <Dashboard />;
    }
  }

  return <AdminLayout>{renderPage()}</AdminLayout>;
}
