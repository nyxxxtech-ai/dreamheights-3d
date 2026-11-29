import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArchitecturalPins } from "./ArchitecturalPins";
import { 
  Sun, 
  Moon, 
  Film, 
  ChevronDown, 
  Sparkles, 
  RotateCcw,
  Volume2,
  VolumeX,
  ArrowRight
} from "lucide-react";

interface HeroProps {
  onReplayLoader: () => void;
  onExploreClick: () => void;
}

export type ViewMode = "day" | "night" | "video";

export const Hero = ({ onReplayLoader, onExploreClick }: HeroProps) => {
  const [viewMode, setViewMode] = useState<ViewMode>("day");
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section id="hero" className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden select-none">
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#0d101a]">
        <AnimatePresence mode="wait">
          {viewMode === "day" && (
            <motion.div
              key="day-bg"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src="/assets/images/dreamsquare.jpg"
                alt="Dream Heights by Day"
                className="w-full h-full object-cover object-center filter brightness-90 contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0d101a]/70 via-black/25 to-[#0d101a]/90" />
            </motion.div>
          )}

          {viewMode === "night" && (
            <motion.div
              key="night-bg"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src="/assets/images/03_gazebo_aerial_opt.jpg"
                alt="Dream Heights by Night"
                className="w-full h-full object-cover object-center filter brightness-[0.75] contrast-[1.15] hue-rotate-[-10deg]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0d101a]/85 via-[#131a2c]/40 to-[#0d101a]/95" />
            </motion.div>
          )}

          {viewMode === "video" && (
            <motion.div
              key="video-bg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 w-full h-full"
            >
              <video
                ref={videoRef}
                src="/assets/video/hero_video.mp4"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="w-full h-full object-cover filter brightness-[0.85] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0d101a]/70 via-transparent to-[#0d101a]/90" />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,13,20,0.6)_100%)]" />
      </div>

      <ArchitecturalPins />

      <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 pt-32 pb-16 my-auto max-w-5xl mx-auto pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.07] border border-white/10 backdrop-blur-md mb-6"
        >
          <Sparkles className="size-3 text-[#bad1de]" />
          <span className="text-[10px] font-mono tracking-[0.25em] text-[#f6f6f1]/80 uppercase">
            Contemporary Himalayan Architecture
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[-0.03em] leading-[0.88] text-[#f6f6f1] font-normal drop-shadow-2xl"
        >
          Dream Heights
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-script text-3xl sm:text-5xl md:text-6xl text-[#bad1de] -mt-2 sm:-mt-4 mb-8 drop-shadow-lg -rotate-1 select-none"
        >
          Dharamkot Residences
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 text-sm sm:text-base md:text-lg font-serif text-[#f6f6f1]/90 tracking-wide"
        >
          <span className="italic font-light">A place</span>

          <div className="flex items-center p-1 rounded-full bg-black/50 border border-white/15 backdrop-blur-xl shadow-inner">
            <button
              onClick={() => setViewMode("day")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono tracking-wider transition-all duration-300 ${
                viewMode === "day"
                  ? "bg-[#f6f6f1] text-[#0d101a] font-medium shadow-md"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <Sun className="size-3" />
              <span>by day</span>
            </button>

            <div className="h-3 w-px bg-white/20 mx-1" />

            <button
              onClick={() => setViewMode("night")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono tracking-wider transition-all duration-300 ${
                viewMode === "night"
                  ? "bg-[#f6f6f1] text-[#0d101a] font-medium shadow-md"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <Moon className="size-3" />
              <span>by night</span>
            </button>

            <div className="h-3 w-px bg-white/20 mx-1" />

            <button
              onClick={() => setViewMode("video")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono tracking-wider transition-all duration-300 ${
                viewMode === "video"
                  ? "bg-[#f6f6f1] text-[#0d101a] font-medium shadow-md"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <Film className="size-3" />
              <span>film</span>
            </button>
          </div>

          <span className="italic font-light">to return to</span>
        </motion.div>
      </div>

      <footer className="relative z-20 px-6 md:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4 pointer-events-auto border-t border-white/10 bg-[#0d101a]/40 backdrop-blur-md">
        <div className="flex items-center gap-4 text-xs font-mono text-white/60">
          <div className="flex flex-col">
            <span className="text-white/90 font-medium">Dharamkot, Himalayas</span>
            <span className="text-[10px] text-white/40">32°14'47" N • 76°19'24" E</span>
          </div>
          <div className="h-4 w-px bg-white/15" />
          <div className="flex flex-col">
            <span className="text-white/90 font-medium">Elev. 2,100 M</span>
            <span className="text-[10px] text-emerald-400">Pristine Pine Valley</span>
          </div>
        </div>

        <button
          onClick={onExploreClick}
          className="group flex flex-col items-center gap-1 text-[10px] font-mono tracking-[0.25em] uppercase text-white/50 hover:text-white transition-colors"
        >
          <span>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="size-3.5 text-[#bad1de]" />
          </motion.div>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={onReplayLoader}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-mono text-white/70 hover:text-white transition-colors"
            title="Replay Architectural Preloader"
          >
            <RotateCcw className="size-3" />
            <span className="hidden sm:inline">Replay Intro</span>
          </button>

          {viewMode === "video" && (
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              title={isMuted ? "Unmute Sound" : "Mute Sound"}
            >
              {isMuted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
            </button>
          )}

          <button
            onClick={onExploreClick}
            className="group flex items-center gap-2 px-5 py-2 rounded-full bg-[#f6f6f1] text-[#0d101a] font-medium text-xs font-mono tracking-wider uppercase hover:bg-white hover:shadow-[0_0_20px_rgba(246,246,241,0.3)] transition-all duration-300"
          >
            <span>View Residences</span>
            <ArrowRight className="size-3 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </footer>
    </section>
  );
};
