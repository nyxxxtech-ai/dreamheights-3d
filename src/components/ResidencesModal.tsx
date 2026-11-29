import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ArrowRight, ShieldCheck, Sparkles, Bed, Maximize2, Compass } from "lucide-react";

interface ResidencesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInquire: (residenceName: string) => void;
}

const residencesList = [
  {
    id: "penthouse",
    name: "The Royal Sky Penthouse",
    type: "Duplex Penthouse",
    bedrooms: "4 Suites",
    area: "280 m²",
    elevation: "Floor 8-9",
    image: "/assets/images/slide1_bg.jpg",
    specs: ["Private Rooftop Solarium", "Dual Master Fireplaces", "Wrap-Around Himalayan Deck"],
    status: "Reserved / 2 Available",
  },
  {
    id: "horizon",
    name: "Panorama Horizon Suite",
    type: "Single-Level Suite",
    bedrooms: "3 Bedrooms",
    area: "185 m²",
    elevation: "Floors 3-7",
    image: "/assets/images/04_luxury_living.jpg",
    specs: ["Floor-to-Ceiling Thermal Glass", "Sunset Pine View", "Italian Marble Bathrooms"],
    status: "Available",
  },
  {
    id: "garden",
    name: "The Garden Villa",
    type: "Ground + Private Garden",
    bedrooms: "3 Bedrooms",
    area: "210 m²",
    elevation: "Ground Level",
    image: "/assets/images/05_poolside.jpg",
    specs: ["Direct Lawn & Courtyard Access", "Private Cedar Sauna", "Dedicated Wine Cellar"],
    status: "Available",
  },
];

export const ResidencesModal = ({ isOpen, onClose, onInquire }: ResidencesModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-xl select-none"
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative w-full max-w-5xl max-h-[90vh] bg-[#131a2c] border border-white/15 rounded-2xl overflow-hidden shadow-2xl flex flex-col text-[#f6f6f1]"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-[#192642]/40">
              <div className="flex items-center gap-3">
                <span className="flex size-2 rounded-full bg-emerald-400" />
                <h3 className="font-serif text-xl text-white font-medium">
                  Available Residences & Penthouses
                </h3>
                <span className="hidden sm:inline-block text-xs font-mono text-[#bad1de] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10">
                  Limited to 28 Homes
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {residencesList.map((res) => (
                  <div
                    key={res.id}
                    className="group bg-[#0d101a]/70 border border-white/10 hover:border-white/30 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl"
                  >
                    <div>
                      <div className="relative h-48 w-full overflow-hidden">
                        <img
                          src={res.image}
                          alt={res.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0d101a] via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 text-[10px] font-mono tracking-wider uppercase bg-black/70 backdrop-blur-md px-2 py-0.5 rounded text-[#bad1de] border border-white/10">
                          {res.type}
                        </span>
                      </div>

                      <div className="p-4 pt-2">
                        <h4 className="font-serif text-lg text-white group-hover:text-[#bad1de] transition-colors leading-tight">
                          {res.name}
                        </h4>

                        <div className="grid grid-cols-2 gap-2 mt-3 text-xs font-mono text-white/70 border-y border-white/10 py-2.5">
                          <div className="flex items-center gap-1.5">
                            <Bed className="size-3 text-[#bad1de]" />
                            <span>{res.bedrooms}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Maximize2 className="size-3 text-[#bad1de]" />
                            <span>{res.area}</span>
                          </div>
                          <div className="flex items-center gap-1.5 col-span-2">
                            <Compass className="size-3 text-[#bad1de]" />
                            <span>{res.elevation}</span>
                          </div>
                        </div>

                        <ul className="mt-3 space-y-1.5 text-xs text-white/60 font-sans">
                          {res.specs.map((spec, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <Check className="size-3 text-emerald-400 shrink-0" />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="p-4 pt-0 border-t border-white/5 mt-4">
                      <div className="flex items-center justify-between mb-3 text-[11px] font-mono text-emerald-400">
                        <span>{res.status}</span>
                      </div>
                      <button
                        onClick={() => {
                          onInquire(res.name);
                          onClose();
                        }}
                        className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-white/10 hover:bg-white hover:text-black transition-all duration-200 text-xs font-mono tracking-wider uppercase text-white font-medium border border-white/15"
                      >
                        <span>Inquire Now</span>
                        <ArrowRight className="size-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/60">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="size-5 text-[#bad1de]" />
                  <span>Master-Planned Architectural Enclave • Dharamkot Valley</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 text-amber-400" />
                  <span>Exclusive Private Viewings Available Upon Request</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
