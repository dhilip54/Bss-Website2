import React, { useState } from "react";
import { CheckCircle, ArrowRight } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Products() {
  const { theme, content } = useTheme();
  const { products } = content;
  const [active, setActive] = useState(0);

  const product = products[active];

  return (
    <section id="products" className="py-24" style={{ background: theme.surface }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
            style={{ background: `${theme.primary}18`, color: theme.primary }}
          >
            Our Products
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-4" style={{ color: theme.dark }}>
            Flagship Enterprise Platforms
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base">
            Purpose-built software that solves real operational challenges at scale.
          </p>
        </div>

        {/* Product tabs */}
        <div className="flex gap-3 mb-10 justify-center flex-wrap">
          {products.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActive(i)}
              className="px-6 py-3 rounded-xl font-bold text-sm transition-all border-2"
              style={
                i === active
                  ? {
                      background: theme.primary,
                      borderColor: theme.primary,
                      color: theme.light,
                    }
                  : {
                      background: "transparent",
                      borderColor: theme.border,
                      color: theme.dark,
                    }
              }
            >
              {p.title}
            </button>
          ))}
        </div>

        {/* Product card */}
        <div
          className="rounded-3xl overflow-hidden border shadow-xl"
          style={{ borderColor: theme.border, background: theme.light }}
        >
          <div className="grid lg:grid-cols-2">
            {/* Image */}
            <div className="relative h-64 lg:h-auto">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to right, transparent 60%, ${theme.light})`,
                }}
              />
              <div
                className="absolute top-6 left-6 px-4 py-2 rounded-xl text-white text-sm font-bold"
                style={{ background: theme.primary }}
              >
                {product.tagline}
              </div>
            </div>

            {/* Content */}
            <div className="p-8 lg:p-12">
              <h3
                className="text-3xl font-black mb-3"
                style={{ color: theme.dark }}
              >
                {product.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-8">
                {product.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <h4
                    className="text-xs font-black uppercase tracking-widest mb-4"
                    style={{ color: theme.primary }}
                  >
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle
                          className="w-4 h-4 mt-0.5 shrink-0"
                          style={{ color: theme.primary }}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4
                    className="text-xs font-black uppercase tracking-widest mb-4"
                    style={{ color: theme.secondary }}
                  >
                    Business Benefits
                  </h4>
                  <ul className="space-y-2">
                    {product.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle
                          className="w-4 h-4 mt-0.5 shrink-0"
                          style={{ color: theme.secondary }}
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white text-sm transition-all hover:opacity-90"
                style={{ background: theme.secondary }}
              >
                Request a Demo
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
