import { useState } from "react";
import { motion } from "motion/react";
import { Game } from "../types";
import { Search, Gamepad2, ArrowRight, ShieldCheck, Download, AlertCircle, Info, Construction } from "lucide-react";

interface GamesStoreProps {
  games: Game[];
  onSelectGame: (gameId: string) => void;
}

export default function GamesStore({ games, onSelectGame }: GamesStoreProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Sports", "Simulation", "Action", "Adventure"];

  // Filter logic
  const filteredGames = games.filter(game => {
    const matchesSearch = game.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          game.about.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          game.presents.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || game.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-10">
      {/* Header section with instructions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold font-sans tracking-tight text-white md:text-4xl">
            🛡️ RANOX Games Store
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Browse through unique, rare, or hard-to-find mobile games, custom editions, and secure mods.
          </p>
        </div>
        <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs text-blue-400 flex items-center gap-2 max-w-sm">
          <Info className="h-4 w-4 shrink-0" />
          <span>Desktop Site mode is recommended on mobile browsers for optimal visual performance.</span>
        </div>
      </div>

      {/* Search & Filter bar */}
      <div className="flex flex-col gap-4 border border-slate-850 bg-slate-900/25 p-4 rounded-2xl md:flex-row md:items-center">
        {/* Search input field */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search game, developer, size or mod name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 overflow-x-auto select-none no-scrollbar">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all border ${
                selectedCategory === category
                  ? "bg-cyan-500 border-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/15"
                  : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Games Catalog Grid */}
      {filteredGames.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGames.map((game, idx) => {
            const isComingSoon = game.isComingSoon;

            return (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border ${
                  isComingSoon
                    ? "border-amber-500/10 bg-amber-500/[0.02]"
                    : "border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/70"
                } p-6 transition-all duration-300 group`}
              >
                {/* Category & Status Badges */}
                <div className="flex justify-between items-center mb-4">
                  <span className="rounded-md bg-slate-800/80 border border-slate-700 px-2.5 py-0.5 text-xs font-semibold text-slate-300">
                    {game.category}
                  </span>

                  {isComingSoon ? (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-amber-400 uppercase tracking-wider bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                      <Construction className="h-3 w-3" />
                      <span>In Development</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                      <ShieldCheck className="h-3 w-3 animate-pulse" />
                      <span>Verified Safe</span>
                    </span>
                  )}
                </div>

                {/* Content Block */}
                <div className="space-y-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                    <Gamepad2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {game.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">
                      {game.presents} • {game.size}
                    </p>
                  </div>
                  <p className="text-sm text-slate-400 line-clamp-3 leading-relaxed">
                    {game.about}
                  </p>
                </div>

                {/* Footer Controls */}
                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between">
                  {isComingSoon ? (
                    <span className="text-xs text-slate-500 italic">Expected future release by Yuvraj</span>
                  ) : (
                    <div className="flex flex-col font-mono text-[10px] text-slate-500">
                      <span>VER: {game.version}</span>
                      <span>OS: {game.android}</span>
                    </div>
                  )}

                  {isComingSoon ? (
                    <button
                      disabled
                      className="rounded-lg bg-slate-800 border border-slate-700 px-3.5 py-1.5 text-xs font-semibold text-slate-500 cursor-not-allowed"
                    >
                      COMING SOON
                    </button>
                  ) : game.hasSubpage ? (
                    <button
                      onClick={() => onSelectGame(game.id)}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-cyan-400 hover:text-cyan-300 group-hover:translate-x-1 transition-transform"
                    >
                      <span>Explore Cheats</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <a
                      href={game.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-yellow-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition-all hover:bg-yellow-400"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>DOWNLOAD</span>
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/10 p-12 text-center max-w-lg mx-auto space-y-4">
          <AlertCircle className="h-12 w-12 text-yellow-500 mx-auto animate-bounce" />
          <h3 className="text-lg font-bold text-white">No Games Found</h3>
          <p className="text-slate-400 text-sm">
            We couldn't find any games matching "{searchQuery}" under the category "{selectedCategory}". Try refining your search query!
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-slate-700"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
