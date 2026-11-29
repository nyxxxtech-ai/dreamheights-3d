import { useState } from "react";
import { ReactLenis } from "lenis/react";
import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ResidencesModal } from "./components/ResidencesModal";
import { ContactModal } from "./components/ContactModal";
import { InvestmentCalculator } from "./components/InvestmentCalculator";
import { Emblem } from "./components/Emblem";
import { Trees, Building2, Sparkles, Compass } from "lucide-react";

export function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [residencesModalOpen, setResidencesModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedResidence, setSelectedResidence] = useState<string>("");

  const handleInquire = (residenceName: string) => {
    setSelectedResidence(residenceName);
    setContactModalOpen(true);
  };

  return (
    <ReactLenis root>
      <div className="relative min-h-screen bg-[#0d101a] text-[#f6f6f1] selection:bg-[#bad1de]/30">
        {showPreloader && (
          <Preloader onComplete={() => setShowPreloader(false)} />
        )}

        <Navbar
          onOpenResidences={() => setResidencesModalOpen(true)}
          onOpenContact={() => {
            setSelectedResidence("");
            setContactModalOpen(true);
          }}
        />

        <Hero
          onReplayLoader={() => setShowPreloader(true)}
          onExploreClick={() => setResidencesModalOpen(true)}
        />

        <section className="relative z-20 py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#bad1de] tracking-[0.25em] uppercase mb-3">
                <Compass className="size-3.5" />
                <span>The Vision</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white max-w-xl leading-tight">
                Architecture shaped by mountain topography.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-white/60 max-w-md font-sans leading-relaxed">
              Designed around the terrain of the Dhauladhar foothills, Dream Heights uses load-bearing stone masonry, seasoned local pine timber, and high-performance triple-glazed thermal curtain walls.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-[#131a2c]/60 border border-white/10 hover:border-white/30 rounded-2xl p-6 transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#bad1de]">01</span>
                <Trees className="size-4 text-[#bad1de]" />
              </div>
              <h3 className="font-serif text-2xl text-white mb-2">
                Himalayan Seclusion
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-sans mb-6">
                Positioned at 2,100 meters elevation in deodar pine forest, with walking access to Dharamkot village trails.
              </p>
              <div className="h-40 rounded-xl overflow-hidden border border-white/10">
                <img
                  src="/assets/images/01_grand_gate_opt.jpg"
                  alt="Himalayan Seclusion"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div className="group bg-[#131a2c]/60 border border-white/10 hover:border-white/30 rounded-2xl p-6 transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#bad1de]">02</span>
                <Building2 className="size-4 text-[#bad1de]" />
              </div>
              <h3 className="font-serif text-2xl text-white mb-2">
                Low-Density Boutique
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-sans mb-6">
                A collection of 28 private residences and penthouses built with heavy timber, stone masonry, and acoustic dampening.
              </p>
              <div className="h-40 rounded-xl overflow-hidden border border-white/10">
                <img
                  src="/assets/images/04_dreamsquare_opt.jpg"
                  alt="Low Density Architecture"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div className="group bg-[#131a2c]/60 border border-white/10 hover:border-white/30 rounded-2xl p-6 transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#bad1de]">03</span>
                <Sparkles className="size-4 text-[#bad1de]" />
              </div>
              <h3 className="font-serif text-2xl text-white mb-2">
                Curated Amenities
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-sans mb-6">
                Heated 20m lap pool, 12-seat private screening room, cedar sauna, sunset pavilion, and staffed front desk.
              </p>
              <div className="h-40 rounded-xl overflow-hidden border border-white/10">
                <img
                  src="/assets/images/02_clubhouse_opt.jpg"
                  alt="Curated Amenities"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </section>

        <InvestmentCalculator onInquire={handleInquire} />

        <footer className="relative z-20 border-t border-white/10 bg-[#0d101a] py-16 px-6 md:px-12 text-[#f6f6f1]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <Emblem size={36} className="text-white" />
              <div>
                <h4 className="font-serif text-xl uppercase tracking-widest text-white">
                  Dream Heights
                </h4>
                <p className="text-xs font-mono text-[#bad1de] tracking-wider">
                  Dharamkot, Himachal Pradesh • Elevation 2,100 M
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setResidencesModalOpen(true)}
                className="px-6 py-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white hover:text-black transition-all duration-300 text-xs font-mono tracking-wider uppercase"
              >
                View 28 Residences
              </button>
              <button
                onClick={() => {
                  setSelectedResidence("");
                  setContactModalOpen(true);
                }}
                className="px-6 py-2.5 rounded-full bg-[#f6f6f1] text-[#0d101a] font-medium text-xs font-mono tracking-wider uppercase hover:bg-white shadow-lg transition-all duration-300"
              >
                Schedule Private Visit
              </button>
            </div>
          </div>

          <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-white/40">
            <span>PROJECT DESIGN ARCHIVE // DH-2026</span>
            <span className="mt-2 sm:mt-0">
              CONTEMPORARY BIOPHILIC HIMALAYAN RESIDENCES
            </span>
          </div>
        </footer>

        <ResidencesModal
          isOpen={residencesModalOpen}
          onClose={() => setResidencesModalOpen(false)}
          onInquire={handleInquire}
        />

        <ContactModal
          isOpen={contactModalOpen}
          onClose={() => setContactModalOpen(false)}
          initialResidence={selectedResidence}
        />
      </div>
    </ReactLenis>
  );
}

export default App;
