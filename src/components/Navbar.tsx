import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Emblem } from "./Emblem";
import { X, ArrowUpRight, Phone, Compass } from "lucide-react";

interface NavbarProps {
  onOpenResidences?: () => void;
  onOpenContact?: () => void;
}

export const Navbar = ({ onOpenResidences, onOpenContact }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 px-6 md:px-12 py-5 flex items-center justify-between pointer-events-auto bg-gradient-to-b from-[#0d101a]/90 via-[#0d101a]/40 to-transparent backdrop-blur-[2px]">
        <div className="flex items-center gap-6">
          <button
            onClick={() => setIsMenuOpen(true)}
            className="group flex items-center gap-2.5 text-xs font-mono tracking-[0.2em] uppercase text-white/80 hover:text-white transition-colors"
          >
            <div className="flex flex-col gap-1 w-4">
              <span className="h-px w-4 bg-white/70 group-hover:w-5 group-hover:bg-white transition-all duration-300" />
              <span className="h-px w-2.5 bg-white/70 group-hover:w-5 group-hover:bg-white transition-all duration-300" />
            </div>
            <span className="hidden sm:inline">Menu</span>
          </button>

          <span className="hidden lg:inline-flex items-center gap-2 text-[10px] font-mono tracking-widest text-white/40 border-l border-white/10 pl-6">
            <Compass className="size-3 text-[#bad1de]" />
            32°14'N 76°19'E
          </span>
        </div>

        <div className="flex items-center gap-2.5 cursor-pointer select-none">
          <Emblem size={22} className="text-[#f6f6f1]" />
          <div className="flex flex-col">
            <span className="font-serif text-sm tracking-[0.25em] text-[#f6f6f1] uppercase font-medium">
              Dream Heights
            </span>
            <span className="text-[9px] font-sans text-[#bad1de] tracking-[0.35em] uppercase -mt-0.5">
              Residences
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <button
            onClick={onOpenResidences}
            className="hidden sm:flex items-center gap-1.5 text-xs font-mono tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors"
          >
            <span>Residences</span>
            <ArrowUpRight className="size-3" />
          </button>

          <button
            onClick={onOpenContact}
            className="relative px-3.5 py-1.5 rounded-full border border-white/20 bg-white/5 hover:bg-white hover:text-black transition-all duration-300 text-xs font-mono tracking-[0.15em] uppercase text-white shadow-sm flex items-center gap-2"
          >
            <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Inquire</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#0d101a]/98 backdrop-blur-2xl p-6 md:p-12 flex flex-col justify-between text-[#f6f6f1]"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div className="flex items-center gap-3">
                <Emblem size={28} className="text-[#f6f6f1]" />
                <span className="font-serif text-lg tracking-[0.2em] uppercase">
                  Dream Heights
                </span>
              </div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-white/60 hover:text-white p-2"
              >
                <span>Close</span>
                <X className="size-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 my-auto py-8">
              <div className="md:col-span-8 space-y-4 sm:space-y-6">
                {[
                  { num: "01", label: "Master Concept & Vision", desc: "Alpine architecture integrated into mountain terrain" },
                  { num: "02", label: "Residences & Master Penthouses", desc: "2 & 3 Bedroom residences with wrap-around balconies" },
                  { num: "03", label: "Wellness Club & Amenities", desc: "Heated hydro-pool, cedar sauna, private theater" },
                  { num: "04", label: "Dharamkot Location", desc: "Alpine ridge positioning with year-round road connectivity" },
                  { num: "05", label: "Schedule Private Presentation", desc: "Arrange an in-person or virtual walkthrough" },
                ].map((item) => (
                  <div
                    key={item.num}
                    onClick={() => setIsMenuOpen(false)}
                    className="group flex items-baseline gap-4 md:gap-6 cursor-pointer border-b border-white/5 pb-4 hover:border-white/20 transition-colors"
                  >
                    <span className="font-mono text-xs text-[#bad1de] tracking-wider">
                      {item.num}
                    </span>
                    <div>
                      <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-white/90 group-hover:text-white group-hover:translate-x-2 transition-all duration-300 font-normal">
                        {item.label}
                      </h2>
                      <p className="text-xs text-white/40 mt-1 font-sans">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="md:col-span-4 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
                <div>
                  <h4 className="font-mono text-xs text-[#bad1de] uppercase tracking-widest mb-3">
                    Project Overview
                  </h4>
                  <ul className="text-xs text-white/70 space-y-2 font-mono">
                    <li>• Total Units: 28 Exclusive Homes</li>
                    <li>• Location: Dharamkot, Himachal</li>
                    <li>• Elevation: 2,100 meters</li>
                    <li>• Completion: Q4 2026</li>
                    <li>• Master Plan: DH-2026 Architectural Enclave</li>
                  </ul>
                </div>

                <div className="pt-6">
                  <h4 className="font-mono text-xs text-[#bad1de] uppercase tracking-widest mb-2">
                    Direct Concierge
                  </h4>
                  <p className="text-xs text-white/60 font-sans mb-3">
                    Personalized estate management & acquisition inquiry.
                  </p>
                  <a
                    href="tel:+911892246800"
                    className="flex items-center gap-2 text-xs font-mono text-white hover:text-[#bad1de] transition-colors"
                  >
                    <Phone className="size-3 text-[#bad1de]" />
                    +91 1892 246 800
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-6 text-[11px] font-mono text-white/40">
              <span>© 2026 DREAM HEIGHTS RESIDENCES. ALL RIGHTS RESERVED.</span>
              <span className="mt-2 sm:mt-0 tracking-widest">
                DESIGNED WITH CONTEMPORARY ELEGANCE
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
