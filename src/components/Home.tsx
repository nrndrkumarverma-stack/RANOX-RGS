import { motion } from "motion/react";
import { Game } from "../types";
import { Gamepad2, Trophy, ArrowRight, Youtube, ShieldCheck, Sparkles, Star } from "lucide-react";

interface HomeProps {
  games: Game[];
  onNavigateToGame: (gameId: string) => void;
  onNavigateToTab: (tab: string) => void;
}

export default function Home({ games, onNavigateToGame, onNavigateToTab }: HomeProps) {
  // Highlighted games
  const featuredGames = games.filter(g => g.id === "indian-bikes-driving-3d" || g.id === "real-cricket-20" || g.id === "game-changer-5");

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 p-8 md:p-16">
        {/* Ambient background glows */}
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-[120px]" />
        
        {/* Retro Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-4 py-1.5 text-xs font-semibold text-yellow-400"
          >
            <Trophy className="h-4.5 w-4.5" />
            <span>Powering Your Gaming Experience</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-sans text-4xl font-extrabold tracking-tight text-white sm:text-6xl"
          >
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-yellow-400 to-amber-500">RANOX Studio</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base text-slate-300 leading-relaxed md:text-lg"
          >
            Your ultimate premium gateway for top-tier, hard-to-find modified games, high-quality optimization patches, custom game lists, and cheat code registries. Managed by{" "}
            <span className="font-semibold text-yellow-400">Yuvraj Rangera</span>. Explore a safe, fast, and secure hub for all gaming enthusiasts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button
              onClick={() => onNavigateToTab("store")}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 hover:shadow-cyan-500/35"
            >
              <Gamepad2 className="h-5 w-5" />
              <span>Browse Games Store</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="http://www.youtube.com/@rangeragamingstudio5210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-6 py-3 font-semibold text-white transition-all hover:bg-slate-800 hover:border-slate-600"
            >
              <Youtube className="h-5 w-5 text-red-500" />
              <span>Support on YouTube</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* RCB tata IPL Celebration Banner */}
      <div className="rounded-2xl border border-yellow-500/30 bg-gradient-to-r from-amber-900/40 to-slate-950 p-6 md:p-8">
        <div className="flex flex-col items-center gap-4 text-center md:flex-row md:text-left">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 animate-pulse">
            <Trophy className="h-9 w-9" />
          </div>
          <div>
            <h3 className="text-xl font-bold font-sans text-white md:text-2xl">
              ⚡️ RCB is the Champion of TATA IPL 2025!
            </h3>
            <p className="text-slate-300 font-sans mt-1 text-sm md:text-base">
              💥 <span className="font-semibold text-yellow-400">EE SALA CUP NAMDU!</span> 🔥 Celebrations are live on YouTube. Check our exclusive game patches styled with special champion updates!
            </p>
          </div>
          <a
            href="http://www.youtube.com/@rangeragamingstudio5210"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 shrink-0 rounded-lg bg-yellow-500 px-4 py-2 text-xs font-bold text-slate-950 transition-all hover:bg-yellow-400 md:ml-auto"
          >
            WATCH ON YOUTUBE
          </a>
        </div>
      </div>

      {/* Featured Games Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold font-sans text-white">Popular Releases</h2>
            <p className="text-slate-400 text-sm">Top levels, high-quality mods, and fully safe configurations</p>
          </div>
          <button
            onClick={() => onNavigateToTab("store")}
            className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredGames.map((game, idx) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition-all duration-300 hover:border-slate-700 hover:bg-slate-900/90"
            >
              {/* Dynamic decorative badge */}
              <div className="absolute top-4 right-4 text-xs font-bold">
                <span className="rounded-full bg-slate-800 border border-slate-700 px-3 py-1 text-cyan-400 shrink-0">
                  {game.category}
                </span>
              </div>

              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 mb-4 group-hover:bg-cyan-500/20 transition-all">
                  <Gamepad2 className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {game.name}
                </h3>
                <p className="text-xs text-slate-500 mb-3 font-mono">
                  By {game.presents} • {game.size}
                </p>
                <p className="text-sm text-slate-300 line-clamp-3 mb-6">
                  {game.about}
                </p>
              </div>

              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-slate-800/80">
                {game.hasSubpage ? (
                  <button
                    onClick={() => onNavigateToGame(game.id)}
                    className="w-full text-center py-2.5 rounded-xl bg-slate-800 text-xs font-semibold text-white border border-slate-700 transition-all hover:bg-slate-700 hover:text-cyan-300"
                  >
                    Explore Cheats & Info
                  </button>
                ) : (
                  <a
                    href={game.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center py-2.5 rounded-xl bg-slate-800 text-xs font-semibold text-white border border-slate-700 transition-all hover:bg-slate-700 hover:text-cyan-300"
                  >
                    Direct APK Download
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Value Pillars Section */}
      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6 space-y-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-white text-lg">100% Safe & Secure</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            All files, cheat codes, updates, and APK installers published on RGS are completely vetted, safe, and secure. We promote responsible gaming.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6 space-y-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
            <Sparkles className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-white text-lg">Regular Updates</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            The gaming industry evolves rapidly. RANOX Studio works around the clock to publish technical enhancements, latest patches, and active cheat codes.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6 space-y-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-500">
            <Star className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-white text-lg">Exclusive Content</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Explore premium materials from Game Changer 5 Cricket to complete in-game mobile cheat registries for Indian Bikes Driving 3D.
          </p>
        </div>
      </section>
    </div>
  );
}
