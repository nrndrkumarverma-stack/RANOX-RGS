import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Game, CheatCode } from "../types";
import { 
  ArrowLeft, Download, ShieldCheck, Smartphone, Calendar, 
  HardDrive, Copy, Check, Search, Filter, Play, Info 
} from "lucide-react";

interface GameDetailsProps {
  game: Game;
  onBack: () => void;
}

export default function GameDetails({ game, onBack }: GameDetailsProps) {
  const [cheatSearch, setCheatSearch] = useState("");
  const [selectedCheatCat, setSelectedCheatCat] = useState("All");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Group categories for cheat codes if available
  const cheatCategories = [
    "All",
    "Bikes",
    "SUV / Cars",
    "Super Cars",
    "Animals / Dinosaurs",
    "Player Abilities",
    "Aircraft",
    "Special / Cheat"
  ];

  // Filter cheat codes
  const filteredCheats = game.cheatCodes?.filter(cheat => {
    const matchesSearch = cheat.name.toLowerCase().includes(cheatSearch.toLowerCase()) || 
                          cheat.code.toLowerCase().includes(cheatSearch.toLowerCase());
    const matchesCat = selectedCheatCat === "All" || cheat.category === selectedCheatCat;
    return matchesSearch && matchesCat;
  }) || [];

  // Copy to clipboard
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2000);
  };

  return (
    <div className="space-y-10">
      {/* Back Button and Path Indicator */}
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-white hover:border-slate-700 transition-all"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="text-xs text-slate-500 font-mono">
          <span>STORE</span> / <span className="text-cyan-400 font-bold">{game.name.toUpperCase()}</span>
        </div>
      </div>

      {/* Main Cover Panel */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 p-6 md:p-10">
        <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[100px]" />
        
        <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-8 items-start">
          <div className="space-y-4 max-w-xl">
            <span className="inline-block rounded-md bg-cyan-500/10 border border-cyan-500/20 px-3 py-0.5 text-xs font-semibold text-cyan-400">
              {game.category}
            </span>
            <h1 className="text-3xl font-extrabold font-sans tracking-tight text-white md:text-5xl">
              {game.name}
            </h1>
            <p className="text-slate-500 text-sm font-mono">
              Presented by {game.presents} • Version {game.version}
            </p>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              {game.about}
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4 select-none">
              <div className="rounded-xl bg-slate-950/60 p-3 border border-slate-850">
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">File Size</p>
                <div className="flex items-center gap-1 text-white font-bold font-sans mt-0.5">
                  <HardDrive className="h-4 w-4 text-cyan-400" />
                  <span>{game.size}</span>
                </div>
              </div>
              <div className="rounded-xl bg-slate-950/60 p-3 border border-slate-850">
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Required OS</p>
                <div className="flex items-center gap-1 text-white font-bold font-sans mt-0.5">
                  <Smartphone className="h-4 w-4 text-yellow-500" />
                  <span className="truncate">{game.android.replace("Android ", "")}</span>
                </div>
              </div>
              <div className="rounded-xl bg-slate-950/60 p-3 border border-slate-850">
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Last Update</p>
                <div className="flex items-center gap-1 text-white font-bold font-sans mt-0.5">
                  <Calendar className="h-4 w-4 text-purple-400" />
                  <span>{game.lastUpdated}</span>
                </div>
              </div>
              <div className="rounded-xl bg-emerald-950/20 p-3 border border-emerald-900/30">
                <p className="text-[10px] text-emerald-500 font-mono uppercase tracking-wider">Security</p>
                <div className="flex items-center gap-1 text-emerald-400 font-bold font-sans mt-0.5">
                  <ShieldCheck className="h-4 w-4" />
                  <span>100% Safe</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-3 w-full lg:w-64 shrink-0 bg-slate-950/50 p-6 rounded-2xl border border-slate-850">
            <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest text-center">Available Actions</h3>
            {game.downloadUrl && (
              <a
                href={game.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-yellow-500 py-3 font-extrabold text-slate-950 hover:bg-yellow-400 transition-all text-sm uppercase tracking-wider"
              >
                <Download className="h-4.5 w-4.5" />
                <span>Download APK/XAPK</span>
              </a>
            )}
            {game.playstoreUrl && (
              <a
                href={game.playstoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 py-3 font-semibold text-slate-300 hover:bg-slate-900 hover:text-white transition-all text-xs"
              >
                <Play className="h-4 w-4 text-green-500" />
                <span>View on Google Play</span>
              </a>
            )}
            <p className="text-[10px] text-slate-500 text-center leading-normal mt-2">
              No subscription or key code are required to activate downloaded packages.
            </p>
          </div>
        </div>
      </section>

      {/* Game Features Block */}
      {game.features && game.features.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold font-sans text-white border-l-2 border-cyan-400 pl-3">
            Core Features & Mechanics
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {game.features.map((feature, fIdx) => (
              <div key={fIdx} className="rounded-xl border border-slate-850 bg-slate-900/20 p-5 space-y-2">
                <div className="flex items-center gap-2 text-cyan-400">
                  <Play className="h-4.5 w-4.5 text-cyan-500 shrink-0" />
                  <h4 className="font-bold text-white text-sm">
                    {feature.split(" - ")[0]}
                  </h4>
                </div>
                {feature.split(" - ")[1] && (
                  <p className="text-slate-400 text-xs leading-relaxed pl-6">
                    {feature.split(" - ")[1]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SPECIAL INTERACTIVE SECTION: Cellphone Cheat Codes (Indian Bikes Driving 3D) */}
      {game.id === "indian-bikes-driving-3d" && (
        <section className="space-y-6">
          <div className="rounded-2xl border border-purple-500/20 bg-gradient-to-r from-purple-950/20 to-slate-950/80 p-6 md:p-8">
            <h2 className="text-2xl font-extrabold font-sans text-white tracking-tight">
              📱 Cellphone Cheat Codes Dashboard
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Need assistance? Search for any vehicle, aircraft, animal, or ability in the grid below. Copy the activation number, open your in-game smartphone dialer, and instantiate it immediately!
            </p>
          </div>

          {/* Cheat Codes controls */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search codes (e.g. Thar, G-Wagon, Moon Gravity, 3000)..."
                value={cheatSearch}
                onChange={(e) => setCheatSearch(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Category selection */}
            <div className="flex gap-2 overflow-x-auto select-none no-scrollbar py-1">
              {cheatCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCheatCat(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all border ${
                    selectedCheatCat === cat
                      ? "bg-purple-600 border-purple-500 text-white font-bold"
                      : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {cat === "Animals / Dinosaurs" ? "Dinos" : cat}
                </button>
              ))}
            </div>
          </div>

          {/* List of Cheats */}
          {filteredCheats.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 font-sans">
              <AnimatePresence mode="popLayout">
                {filteredCheats.map(cheat => (
                  <motion.div
                    key={cheat.code}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="flex justify-between items-center bg-slate-900/40 rounded-xl p-4 border border-slate-850 hover:border-slate-800 hover:bg-slate-900 transition-all font-sans relative group"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-mono text-purple-400 tracking-wider font-semibold">
                        {cheat.category}
                      </span>
                      <h4 className="font-bold text-white text-sm truncate max-w-[140px]">
                        {cheat.name}
                      </h4>
                    </div>

                    <button
                      onClick={() => handleCopyCode(cheat.code)}
                      className="flex items-center gap-2 rounded-lg bg-slate-950/80 hover:bg-indigo-950 border border-slate-800 px-3 py-1.5 transition-all text-xs outline-none select-none font-sans"
                    >
                      <span className="font-mono font-extrabold text-cyan-300">
                        {cheat.code}
                      </span>
                      {copiedCode === cheat.code ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <Copy className="h-3 w-3 text-slate-500 shrink-0 group-hover:text-slate-300 transition-colors" />
                      )}
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-8 text-center max-w-sm mx-auto space-y-2">
              <Info className="h-10 w-10 text-purple-400 mx-auto" />
              <h4 className="font-bold text-white">No Cheat Found</h4>
              <p className="text-slate-400 text-xs">
                Try searching for different keywords or checking another category filter.
              </p>
            </div>
          )}

          {/* Quick instructions manual */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/10 p-5 leading-relaxed text-slate-400 text-xs flex gap-3">
            <Info className="h-5 w-5 text-purple-400 shrink-0" />
            <div className="space-y-1">
              <p className="font-semibold text-slate-350">Quick Guide:</p>
              <p>For monster trucks, type '0' prefixed before any of your standard car cheat codes. Use dial numbers with standard precautions. Enjoy responsibly.</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
