import { useState, useEffect } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import ProductView from "./components/ProductView";
import PitchSession from "./components/PitchSession";
import PerformanceReport from "./components/PerformanceReport";

export default function ProductPitchUI() {
  const [route, setRoute] = useState("dashboard");
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("pp_products_v1");
    if (saved) return JSON.parse(saved);
    // sample product with hotspots (coordinates are percent x/y)
    return [
      {
        id: "p-1",
        name: "Aurora Smart Headset",
        tagline: "Clear calls. Longer battery. Comfortable fit.",
        img: "https://images.unsplash.com/photo-1518444022151-2c8e0b8f7d3a?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=dummy",
        threeD: false,
        description:
          "A modern headset combining active noise cancellation, 40-hour battery and lightweight carbon fiber shell.",
        hotspots: [
          {
            id: "h-1",
            name: "Battery Module",
            x: 72,
            y: 62,
            idealTalkingPoints:
              "Up to 40 hours, fast-charge 10 minutes = 4 hours playback. Swappable pack in next variant.",
            focus: "technical"
          },
          {
            id: "h-2",
            name: "Microphone Array",
            x: 36,
            y: 44,
            idealTalkingPoints:
              "Beamforming mics for clear voice capture in noisy environments; reduces wind noise by 60%.",
            focus: "performance"
          },
          {
            id: "h-3",
            name: "Comfort Cushion",
            x: 48,
            y: 80,
            idealTalkingPoints:
              "Memory foam cushions with breathable fabric; designed for >8 hours continuous wear.",
            focus: "emotional"
          }
        ]
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("pp_products_v1", JSON.stringify(products));
  }, [products]);

  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  useEffect(() => setSelectedProduct(products[0] || null), []);

  // Dark mode state (persisted)
  const [dark, setDark] = useState(() => localStorage.getItem('pp_dark') === '1');
  useEffect(() => {
    try {
      if (dark) {
        document.documentElement.classList.add('dark');
        document.body.style.background = '#0f172a';
        document.body.style.color = '#e6eef8';
      } else {
        document.documentElement.classList.remove('dark');
        document.body.style.background = '';
        document.body.style.color = '';
      }
    } catch (e) {}
    localStorage.setItem('pp_dark', dark ? '1' : '0');
  }, [dark]);

  // Simple page layout
  return (
    <div className={dark ? "min-h-screen bg-gray-900 text-gray-100" : "min-h-screen bg-[#f2f5f8] text-slate-900"}>
      <div className="max-w-7xl mx-auto p-6">
        <Header onNavigate={setRoute} route={route} dark={dark} setDark={setDark} />
        <div className="mt-6 grid grid-cols-12 gap-6">
          <aside className="col-span-3">
            <Sidebar
              products={products}
              onSelect={(p) => {
                setSelectedProduct(p);
                setRoute("product");
              }}
              route={route}
              onNavigate={setRoute}
            />
          </aside>
          <main className="col-span-9">
            {route === "dashboard" && (
              <Dashboard products={products} onOpen={(p) => { setSelectedProduct(p); setRoute("product"); }} />
            )}
            {route === "product" && selectedProduct && (
              <ProductView
                product={selectedProduct}
                onUpdate={(p) => setProducts((prev) => prev.map(x => x.id === p.id ? p : x))}
                onStartPitch={(hotspot) => setRoute({ name: "pitch", productId: selectedProduct.id, hotspotId: hotspot.id })}
              />
            )}
            {typeof route === "object" && route.name === "pitch" && (
              <PitchSession
                product={selectedProduct}
                hotspot={selectedProduct.hotspots.find(h=>h.id===route.hotspotId)}
                onFinish={(report) => { /* store or show */ alert("Pitch recorded. Open Report in Performance tab."); localStorage.setItem("pp_last_report", JSON.stringify(report)); setRoute("report"); }}
              />
            )}
            {route === "report" && (
              <PerformanceReport report={JSON.parse(localStorage.getItem("pp_last_report") || "null") } />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}