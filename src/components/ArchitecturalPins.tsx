import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, ArrowUpRight } from "lucide-react";

export interface PinItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  top: string;
  left: string;
}

export const dreamHeightsPins: PinItem[] = [
  {
    id: "gate",
    title: "The Grand Gateway",
    subtitle: "Entry & Concierge",
    category: "Architecture",
    description: "Monolithic natural stone portals, guarded 24/7 biometric access, and private winding approach boulevard.",
    image: "/assets/images/01_grand_gate_opt.jpg",
    top: "72%",
    left: "22%",
  },
  {
    id: "square",
    title: "Dream Square & Towers",
    subtitle: "Residential Community",
    category: "Residences",
    description: "Low-density contemporary towers framed by cascading alpine gardens, stone walking paths, and expansive sun terraces.",
    image: "/assets/images/04_dreamsquare_opt.jpg",
    top: "44%",
    left: "50%",
  },
  {
    id: "clubhouse",
    title: "Horizon Clubhouse & Spa",
    subtitle: "Wellness & Leisure",
    category: "Amenities",
    description: "State-of-the-art wellness facility featuring heated hydro-pools, Nordic cedar sauna, fitness pavilion, and residents lounge.",
    image: "/assets/images/02_clubhouse_opt.jpg",
    top: "60%",
    left: "76%",
  },
  {
    id: "gazebo",
    title: "Sky Gazebo & Solarium",
    subtitle: "Panoramic Vista",
    category: "Landscape",
    description: "Perched 2,100 meters above sea level with unobstructed 360° views across eternal pine valleys and snow-crowned peaks.",
    image: "/assets/images/03_gazebo_aerial_opt.jpg",
    top: "30%",
    left: "35%",
  },
];

interface ArchitecturalPinsProps {
  onSelectPin?: (pin: PinItem) => void;
}

export const ArchitecturalPins = ({ onSelectPin }: ArchitecturalPinsProps) => {
  const [activePinId, setActivePinId] = useState<string | null>(null);

  return (
    <div className="absolute inset-0 pointer-events-none z-30">
      {dreamHeightsPins.map((pin) => {
        const isActive = activePinId === pin.id;
        const isRightSide = parseFloat(pin.left) > 50;

        return (
          <div
            key={pin.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
            style={{ top: pin.top, left: pin.left }}
          >
            <div className="relative group cursor-pointer">
              <div className="absolute inset-0 size-8 -translate-x-1 -translate-y-1 rounded-full bg-white/20 animate-pin-ripple pointer-events-none" />
              <div className="absolute inset-0 size-8 -translate-x-1 -translate-y-1 rounded-full bg-[#bad1de]/30 animate-pin-ripple-delayed pointer-events-none" />

              <button
                onClick={() => {
                  const nextId = isActive ? null : pin.id;
                  setActivePinId(nextId);
                  if (nextId && onSelectPin) {
                    onSelectPin(pin);
                  }
                }}
                className={`relative flex items-center justify-center size-6 rounded-full border transition-all duration-300 backdrop-blur-md shadow-lg ${
                  isActive
                    ? "bg-[#f6f6f1] text-[#0d101a] border-white scale-110"
                    : "bg-[#0d101a]/70 text-[#f6f6f1] border-white/40 hover:scale-110 hover:border-white hover:bg-[#192642]"
                }`}
                aria-label={pin.title}
              >
                {isActive ? (
                  <X className="size-3 stroke-[2.5]" />
                ) : (
                  <Plus className="size-3 stroke-[2.5]" />
                )}
              </button>

              {!isActive && (
                <div
                  className={`hidden lg:block absolute top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap ${
                    isRightSide ? "right-8" : "left-8"
                  }`}
                >
                  <div className="bg-[#0d101a]/90 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-md text-[11px] font-mono tracking-wider text-white shadow-xl">
                    {pin.title}
                  </div>
                </div>
              )}
            </div>

            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={`fixed sm:absolute z-50 w-[calc(100vw-2rem)] max-w-sm sm:w-80 bg-[#131a2c]/95 backdrop-blur-2xl border border-white/20 rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] pointer-events-auto left-4 right-4 sm:left-auto sm:right-auto top-1/2 -translate-y-1/2 ${
                    isRightSide ? "sm:right-8" : "sm:left-8"
                  }`}
                >
                  <div className="relative h-36 w-full overflow-hidden">
                    <img
                      src={pin.image}
                      alt={pin.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#131a2c] via-transparent to-black/30" />
                    <span className="absolute top-3 left-3 text-[10px] font-mono tracking-widest uppercase bg-black/60 backdrop-blur-md text-white/90 px-2 py-0.5 rounded border border-white/10">
                      {pin.category}
                    </span>
                    <button
                      onClick={() => setActivePinId(null)}
                      className="absolute top-3 right-3 p-1 rounded-full bg-black/60 text-white/80 hover:text-white border border-white/10"
                    >
                      <X className="size-3" />
                    </button>
                  </div>

                  <div className="p-4 pt-2">
                    <div className="text-[10px] font-mono text-[#bad1de] tracking-wider uppercase mb-1">
                      {pin.subtitle}
                    </div>
                    <h3 className="font-serif text-lg font-medium text-white leading-tight mb-2">
                      {pin.title}
                    </h3>
                    <p className="text-xs text-white/70 leading-relaxed font-sans mb-3">
                      {pin.description}
                    </p>

                    <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/60">
                      <span>DREAM HEIGHTS • 0{dreamHeightsPins.indexOf(pin) + 1}</span>
                      <span className="text-[#bad1de] flex items-center gap-0.5">
                        Details <ArrowUpRight className="size-3" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
