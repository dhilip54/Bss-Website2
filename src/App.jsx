import React from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import AdminPanel from "./admin/AdminPanel";

// Public site sections
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Technologies from "./components/Technologies";
import Products from "./components/Products";
import Clients from "./components/Clients";
import Testimonials from "./components/Testimonials";
import News from "./components/News";
import Careers from "./components/Careers";
import AssociatedCompanies from "./components/AssociatedCompanies";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function PublicSite() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Technologies />
        <Products />
        <Clients />
        <Testimonials />
        <News />
        <Careers />
        <AssociatedCompanies />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function AppRouter() {
  const { isAdmin } = useTheme();
  return isAdmin ? <AdminPanel /> : <PublicSite />;
}

export default function App() {
  return (
    <ThemeProvider>
      <AppRouter />
    </ThemeProvider>
  );
}
