import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2 } from "lucide-react";
import { Emblem } from "./Emblem";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialResidence?: string;
}

export const ContactModal = ({ isOpen, onClose, initialResidence }: ContactModalProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl select-none"
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-[#131a2c] border border-white/20 rounded-2xl p-6 sm:p-8 shadow-2xl text-[#f6f6f1]"
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-1.5 rounded-lg border border-white/10 text-white/60 hover:text-white transition-colors"
            >
              <X className="size-4" />
            </button>

            {submitted ? (
              <div className="py-12 flex flex-col items-center text-center">
                <CheckCircle2 className="size-12 text-emerald-400 mb-4" />
                <h3 className="font-serif text-2xl text-white">Inquiry Received</h3>
                <p className="text-xs text-white/70 font-sans mt-2 max-w-xs">
                  Our private estate concierge will contact you within 2 hours to confirm your appointment.
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Emblem size={24} className="text-[#bad1de]" />
                  <span className="text-[10px] font-mono tracking-[0.25em] text-[#bad1de] uppercase">
                    Private Viewing & Presentation
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-2">
                  Schedule an Appointment
                </h3>
                <p className="text-xs text-white/60 font-sans mb-6">
                  {initialResidence
                    ? `Inquiring about: ${initialResidence}`
                    : "Experience Dream Heights Dharamkot with a dedicated estate director."}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-mono text-white/60 uppercase tracking-wider mb-1.5">
                      Full Name
                    </label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full px-4 py-2.5 rounded-lg bg-black/50 border border-white/15 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-[#bad1de]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-white/60 uppercase tracking-wider mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-lg bg-black/50 border border-white/15 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-[#bad1de]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-white/60 uppercase tracking-wider mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-black/50 border border-white/15 text-xs text-white focus:outline-none focus:border-[#bad1de]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3 rounded-xl bg-[#f6f6f1] text-[#0d101a] font-medium text-xs font-mono tracking-widest uppercase hover:bg-white hover:shadow-lg transition-all duration-300"
                  >
                    Confirm Private Inquiry
                  </button>
                </form>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/40">
                  <span>DHARAMKOT • HIMACHAL</span>
                  <span>CONFIDENTIAL & SECURE</span>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
