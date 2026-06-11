import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FAQItem } from "../types";
import { Search, ChevronDown, ChevronUp, HelpCircle, HardDrive, Cpu, ShieldCheck } from "lucide-react";

interface HelpProps {
  faqs: FAQItem[];
}

export default function Help({ faqs }: HelpProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.some((line) => line.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-12">
      {/* Header section with description */}
      <div className="text-center md:text-left space-y-3">
        <h1 className="text-3xl font-extrabold font-sans tracking-tight text-white md:text-4xl">
          🔍 RANOX Help Centre
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-2xl">
          Get fast answers to common questions about downloading installations, using game controllers, and activating smart cheat codes effortlessly.
        </p>
      </div>

      {/* Step by Step Guide Section */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold font-sans text-white border-l-2 border-cyan-400 pl-3">
          Step-by-Step Installation Guide
        </h2>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 font-sans select-none">
          <div className="relative rounded-2xl border border-slate-850 bg-slate-900/20 p-5 space-y-3">
            <div className="text-3xl font-extrabold text-cyan-500/20 absolute right-4 top-4">01</div>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 font-bold text-sm">
              🛒
            </div>
            <h4 className="font-bold text-white text-sm">Browse Store</h4>
            <p className="text-slate-450 text-xs leading-relaxed">
              Open our premium **Games Store** from the primary menu or responsive sliding drawer.
            </p>
          </div>

          <div className="relative rounded-2xl border border-slate-850 bg-slate-900/20 p-5 space-y-3">
            <div className="text-3xl font-extrabold text-cyan-500/20 absolute right-4 top-4">02</div>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400 font-bold text-sm">
              🎯
            </div>
            <h4 className="font-bold text-white text-sm">Select Game</h4>
            <p className="text-slate-450 text-xs leading-relaxed">
              Choose your favorite build (e.g. Real Cricket 20, Game Changer 5, and read reviews/details).
            </p>
          </div>

          <div className="relative rounded-2xl border border-slate-850 bg-slate-900/20 p-5 space-y-3">
            <div className="text-3xl font-extrabold text-cyan-500/20 absolute right-4 top-4">03</div>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-yellow-500/10 text-yellow-500 font-bold text-sm">
              ⚡️
            </div>
            <h4 className="font-bold text-white text-sm">Explore Cheats</h4>
            <p className="text-slate-450 text-xs leading-relaxed">
              Examine live in-game telephone cheat lists. Search, save or copy your favorite vehicle code numbers.
            </p>
          </div>

          <div className="relative rounded-2xl border border-slate-850 bg-slate-900/20 p-5 space-y-3">
            <div className="text-3xl font-extrabold text-cyan-500/20 absolute right-4 top-4">04</div>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 font-bold text-sm">
              🎁
            </div>
            <h4 className="font-bold text-white text-sm">Download File</h4>
            <p className="text-slate-450 text-xs leading-relaxed">
              Tap 'Download' to automatically request secure package installers directly onto your device profile.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs Section with Advanced Filter */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold font-sans text-white border-l-2 border-cyan-400 pl-3">
          Frequently Answered Questions
        </h2>

        {/* Search input specifically for help inquiries */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-505" />
          <input
            type="text"
            placeholder="Type any keywords to filter questions (safeguards, dialer, cheatcodes)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        {filteredFaqs.length > 0 ? (
          <div className="space-y-4">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-850 bg-slate-900/20 overflow-hidden transition-colors"
                >
                  {/* Header Button */}
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full flex justify-between items-center px-6 py-5 hover:bg-slate-900/40 text-left outline-none transition-colors"
                  >
                    <div className="flex items-start gap-3.5 pr-4">
                      <HelpCircle className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="font-bold font-sans text-white text-sm md:text-base">
                        {faq.question}
                      </span>
                    </div>
                    <div>
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 text-slate-500 shrink-0" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-slate-500 shrink-0" />
                      )}
                    </div>
                  </button>

                  {/* Body Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden bg-slate-950/40 border-t border-slate-850/80"
                      >
                        <div className="p-6 text-sm text-slate-350 leading-relaxed font-sans space-y-3">
                          {faq.answer.map((line, lIdx) => (
                            <p key={lIdx} className="flex gap-2.5 items-start">
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-800 text-[10px] font-bold text-cyan-400 mt-0.5">
                                {lIdx + 1}
                              </span>
                              <span>{line}</span>
                            </p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center rounded-xl p-8 border border-slate-800 bg-slate-900/10 text-slate-500 max-w-sm mx-auto">
            No matching questions were found. Change your search criteria and try again.
          </div>
        )}
      </section>
    </div>
  );
}
