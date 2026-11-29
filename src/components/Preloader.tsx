import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Emblem } from "./Emblem";

interface PreloaderProps {
  onComplete: () => void;
}

const CRITICAL_ASSETS = [
  "/assets/images/dreamsquare.jpg",
  "/assets/images/03_gazebo_aerial_opt.jpg",
  "/assets/images/01_grand_gate_opt.jpg",
  "/assets/images/04_dreamsquare_opt.jpg",
  "/assets/images/02_clubhouse_opt.jpg"
];

const TELEMETRY_STAGES = [
  { threshold: 25, label: "LOADING TOPOGRAPHY // DHARAMKOT, HP" },
  { threshold: 50, label: "PREPARING ELEVATION PROFILES" },
  { threshold: 75, label: "INITIALIZING RESIDENCE CATALOG" },
  { threshold: 95, label: "FINALIZING ASSETS" },
  { threshold: 100, label: "DREAM HEIGHTS READY" },
];

export const Preloader = ({ onComplete }: PreloaderProps) => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [activeStage, setActiveStage] = useState(TELEMETRY_STAGES[0].label);

  useEffect(() => {
    let loaded = 0;
    const total = CRITICAL_ASSETS.length;

    CRITICAL_ASSETS.forEach((src) => {
      const img = new Image();
      img.onload = img.onerror = () => {
        loaded += 1;
        const targetPct = Math.round((loaded / total) * 100);
        setProgress((prev) => Math.max(prev, targetPct));
      };
      img.src = src;
    });

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(onComplete, 800);
          }, 300);
          return 100;
        }
        const nextVal = prev + Math.floor(Math.random() * 4 + 2);
        return Math.min(nextVal, 100);
      });
    }, 40);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    const current = TELEMETRY_STAGES.find((s) => progress <= s.threshold) || TELEMETRY_STAGES[TELEMETRY_STAGES.length - 1];
    setActiveStage(current.label);
  }, [progress]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="preloader-container"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            transition: { duration: 0.8, ease: [0.77, 0, 0.175, 1] } 
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between p-6 md:p-12 bg-[#0d101a] text-[#f6f6f1] select-none overflow-hidden"
        >
          <div className="absolute inset-0 bg-arch-grid pointer-events-none opacity-40" />

          <div className="absolute top-6 left-6 md:top-12 md:left-12 size-6 border-t border-l border-white/20 pointer-events-none" />
          <div className="absolute top-6 right-6 md:top-12 md:right-12 size-6 border-t border-r border-white/20 pointer-events-none" />
          <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 size-6 border-b border-l border-white/20 pointer-events-none" />
          <div className="absolute bottom-6 right-6 md:bottom-12 md:right-12 size-6 border-b border-r border-white/20 pointer-events-none" />

          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-white/[0.04] pointer-events-none" />
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-white/[0.04] pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between w-full">
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-white/40">
              DHARAMKOT RESIDENCES // ELEVATION 2,100 M
            </span>
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-limestone/90 drop-shadow-[0_0_15px_rgba(181,206,219,0.2)]"
              >
                <Emblem size={44} />
              </motion.div>
            </div>
            <button
              onClick={() => {
                setProgress(100);
                setIsFinished(true);
                setTimeout(onComplete, 400);
              }}
              className="text-[10px] font-mono tracking-[0.25em] uppercase text-white/40 hover:text-white transition-colors"
            >
              [ Skip Intro ]
            </button>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center w-full max-w-6xl mx-auto my-auto py-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden md:flex md:col-span-3 justify-start"
            >
              <div className="text-center md:text-left">
                <span className="block font-sans text-xs tracking-[0.8em] text-white/40 uppercase">
                  Himalayan
                </span>
                <span className="text-[10px] font-mono text-white/30 tracking-widest mt-1 block">
                  32°14'N 76°19'E
                </span>
              </div>
            </motion.div>

            <div className="md:col-span-6 flex flex-col items-center text-center px-4">
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 }}
                className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[-0.03em] leading-[0.9] text-[#f6f6f1] font-normal"
              >
                Dream<br />Heights
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="font-script text-3xl sm:text-4xl md:text-5xl text-[#bad1de] mt-1 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] select-none -rotate-1"
              >
                Dharamkot Residences
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden md:flex md:col-span-3 justify-end"
            >
              <div className="text-center md:text-right">
                <span className="block font-sans text-xs tracking-[0.8em] text-white/40 uppercase">
                  Residences
                </span>
                <span className="text-[10px] font-mono text-white/30 tracking-widest mt-1 block">
                  Elev. 2,100 M
                </span>
              </div>
            </motion.div>
          </div>

          <div className="relative z-10 flex flex-col items-center w-full max-w-md mx-auto pb-4">
            <div className="relative w-full h-[2px] bg-white/10 rounded-full overflow-hidden mb-5">
              <motion.div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#bad1de]/60 via-[#f6f6f1] to-[#d5b23d]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>

            <div className="flex items-center justify-between w-full text-xs text-white/50 font-mono">
              <span className="text-[11px] tracking-wider text-[#bad1de]">
                {String(progress).padStart(2, "0")}%
              </span>
              <span className="font-mono text-[10px] text-white/80 tracking-[0.2em] uppercase truncate px-2">
                {activeStage}
              </span>
              <span className="text-[11px] tracking-wider text-white/40">100%</span>
            </div>

            <p className="font-sans text-[11px] text-white/40 tracking-wider text-center mt-3 max-w-sm">
              Biophilic mountain architecture immersed in virgin deodar pine canopies and eternal snow-crowned horizons.
            </p>
          </div>

          {isFinished && (
            <>
              <motion.div
                initial={{ height: "50%" }}
                animate={{ height: "0%" }}
                transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
                className="absolute top-0 inset-x-0 bg-[#0d101a] z-50 pointer-events-none border-b border-white/10"
              />
              <motion.div
                initial={{ height: "50%" }}
                animate={{ height: "0%" }}
                transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
                className="absolute bottom-0 inset-x-0 bg-[#0d101a] z-50 pointer-events-none border-t border-white/10"
              />
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
