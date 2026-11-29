import { useState } from "react";
import { Calculator, ShieldCheck, ArrowRight } from "lucide-react";

interface InvestmentCalculatorProps {
  onInquire: (planName: string) => void;
}

const UNITS = [
  { id: "horizon", name: "Panorama Horizon Suite (3 BHK)", price: 44500000, priceFormatted: "₹ 4.45 Cr", rentalYield: "8.8%" },
  { id: "villa", name: "Alpine Garden Villa (3 BHK)", price: 51500000, priceFormatted: "₹ 5.15 Cr", rentalYield: "9.4%" },
  { id: "penthouse", name: "Royal Sky Penthouse (4 BHK)", price: 72000000, priceFormatted: "₹ 7.20 Cr", rentalYield: "10.6%" },
];

export const InvestmentCalculator = ({ onInquire }: InvestmentCalculatorProps) => {
  const [selectedUnitIndex, setSelectedUnitIndex] = useState(0);
  const [downPaymentPct, setDownPaymentPct] = useState(25);
  const [tenureYears, setTenureYears] = useState(15);
  const interestRate = 8.5; // 8.5% p.a. standard luxury home loan

  const activeUnit = UNITS[selectedUnitIndex];
  const totalPrice = activeUnit.price;
  const downPaymentAmount = Math.round((totalPrice * downPaymentPct) / 100);
  const loanAmount = totalPrice - downPaymentAmount;

  // Monthly EMI Calculation
  const monthlyRate = interestRate / (12 * 100);
  const totalMonths = tenureYears * 12;
  const monthlyEmi = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1)
  );

  const formatCurrencyInr = (val: number) => {
    if (val >= 10000000) {
      return `₹ ${(val / 10000000).toFixed(2)} Cr`;
    }
    return `₹ ${(val / 100000).toFixed(2)} Lakh`;
  };

  return (
    <section className="relative z-20 py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10 select-none">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#bad1de] tracking-[0.25em] uppercase mb-3">
            <Calculator className="size-3.5" />
            <span>Commercial Acquisition Engine</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white max-w-xl leading-tight">
            Investment &amp; Possession Estimator
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-white/60 max-w-md font-sans leading-relaxed">
          Calculate acquisition capital, mortgage servicing schedules, and projected rental yields based on local Dharamkot hospitality benchmarks.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#131a2c]/80 border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl backdrop-blur-md">
        <div className="lg:col-span-7 space-y-8">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#bad1de] mb-3">
              1. Select Residence Specification
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {UNITS.map((unit, idx) => (
                <button
                  key={unit.id}
                  onClick={() => setSelectedUnitIndex(idx)}
                  className={`p-4 rounded-xl border text-left transition-all duration-200 ${
                    selectedUnitIndex === idx
                      ? "bg-white/15 border-white text-white shadow-lg"
                      : "bg-black/30 border-white/10 text-white/60 hover:border-white/30"
                  }`}
                >
                  <div className="text-[11px] font-mono text-[#bad1de] truncate">{unit.name}</div>
                  <div className="text-sm font-serif font-semibold text-white mt-1">{unit.priceFormatted}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-mono text-white/80 mb-2">
              <span className="text-[#bad1de] uppercase tracking-wider">2. Down Payment Equity:</span>
              <span className="font-bold text-white">{downPaymentPct}% ({formatCurrencyInr(downPaymentAmount)})</span>
            </div>
            <input
              type="range"
              min={15}
              max={60}
              step={5}
              value={downPaymentPct}
              onChange={(e) => setDownPaymentPct(Number(e.target.value))}
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#bad1de]"
            />
            <div className="flex justify-between text-[10px] font-mono text-white/40 mt-1">
              <span>15% (Min. Equity)</span>
              <span>40%</span>
              <span>60% (Max. Equity)</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-mono text-white/80 mb-2">
              <span className="text-[#bad1de] uppercase tracking-wider">3. Financing Tenure:</span>
              <span className="font-bold text-white">{tenureYears} Years</span>
            </div>
            <input
              type="range"
              min={5}
              max={25}
              step={5}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#bad1de]"
            />
            <div className="flex justify-between text-[10px] font-mono text-white/40 mt-1">
              <span>5 Years</span>
              <span>15 Years</span>
              <span>25 Years</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between bg-black/40 border border-white/10 rounded-xl p-6 sm:p-8">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#bad1de] mb-4 flex items-center justify-between">
              <span>Financial Summary</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px]">Prime Tier</span>
            </div>

            <div className="space-y-4 border-b border-white/10 pb-6">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/60">Estimated Loan Capital:</span>
                <span className="text-white font-medium">{formatCurrencyInr(loanAmount)}</span>
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/60">Annualized Interest Rate:</span>
                <span className="text-white font-medium">{interestRate}% p.a.</span>
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/60">Projected Rental Yield:</span>
                <span className="text-emerald-400 font-bold">{activeUnit.rentalYield} (Hill Station)</span>
              </div>
            </div>

            <div className="pt-6">
              <div className="text-[11px] font-mono text-white/50 uppercase tracking-wider">Estimated Monthly Outlay</div>
              <div className="text-3xl sm:text-4xl font-serif text-[#f6f6f1] mt-1 font-semibold">
                {formatCurrencyInr(monthlyEmi)}
                <span className="text-xs font-mono font-normal text-white/40 ml-2">/ month</span>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <button
              onClick={() => onInquire(`Investment Plan - ${activeUnit.name}`)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#f6f6f1] text-[#0d101a] font-medium text-xs font-mono uppercase tracking-wider hover:bg-white transition-all duration-200 shadow-xl"
            >
              <span>Lock Allocation &amp; Schedule Tour</span>
              <ArrowRight className="size-3.5" />
            </button>
            <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-white/40">
              <ShieldCheck className="size-3 text-[#bad1de]" />
              <span>Master Planned Enclave • Direct Developer Pricing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
