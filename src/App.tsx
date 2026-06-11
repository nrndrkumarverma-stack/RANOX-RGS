import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Gamepad2, Menu, X, Youtube, Star, Trophy, Cookie, 
  ArrowUpRight, Info, ChevronRight, HelpCircle, Flame
} from "lucide-react";

// Types and Data
import { GAMES_LIST, UPDATES_LIST, FAQS_LIST } from "./data";
import { Game } from "./types";

// Page Components
import Home from "./components/Home";
import Updates from "./components/Updates";
import GamesStore from "./components/GamesStore";
import GameDetails from "./components/GameDetails";
import PatchesMods from "./components/PatchesMods";
import Help from "./components/Help";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cookieBannerDismissed, setCookieBannerDismissed] = useState(false);

  // Find the selected game object
  const selectedGame = GAMES_LIST.find(g => g.id === selectedGameId);

  // Helper to handle simple view navigation
  const handleNavigateTab = (tabId: string) => {
    setActiveTab(tabId);
    setSelectedGameId(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Helper to deep dive into a specific game subpage
  const handleNavigateToGame = (gameId: string) => {
    setSelectedGameId(gameId);
    setActiveTab("game_details");
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "updates", label: "Updates" },
    { id: "store", label: "Games Store" },
    { id: "patches", label: "Patches & Mods" },
    { id: "help", label: "Help Center" }
  ];

  return (
    <div id="app-container" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans relative antialiased selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Visual Accent Ambient Lights */}
      <div className="pointer-events-none absolute top-0 left-1/4 h-[500px] w-1/2 -translate-x-1/2 rounded-full bg-cyan-500/5 blur-[160px]" />
      <div className="pointer-events-none absolute top-1/3 right-0 h-[400px] w-[400px] rounded-full bg-purple-500/5 blur-[150px]" />

      {/* Global Navigation Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Brand Logo */}
            <button 
              onClick={() => handleNavigateTab("home")}
              className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950 font-black shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform">
                <Gamepad2 className="h-5 w-5 text-white" />
              </div>
              <div className="text-left">
                <span className="font-display text-lg font-extrabold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                  RANOX
                </span>
                <span className="font-mono text-[10px] block text-cyan-500 font-bold -mt-1 uppercase tracking-widest">
                  Studio • RGS
                </span>
              </div>
            </button>

            {/* Desktop Link items */}
            <nav className="hidden md:flex items-center gap-1.5">
              {navLinks.map((link) => {
                const isActive = activeTab === link.id || (link.id === "store" && activeTab === "game_details");
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavigateTab(link.id)}
                    className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      isActive 
                        ? "text-cyan-400 bg-slate-900 border border-slate-800" 
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            {/* YouTube Social Lead */}
            <div className="hidden md:flex items-center gap-3">
              <a 
                href="http://www.youtube.com/@rangeragamingstudio5210" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/40 px-3.5 py-1.5 text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-900 hover:border-slate-700 transition-all cursor-pointer"
              >
                <Youtube className="h-4 w-4 text-red-500" />
                <span>RGS YouTube</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            </div>

            {/* Mobile hamburger menu toggle */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-b border-slate-900 bg-slate-950"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {navLinks.map((link) => {
                  const isActive = activeTab === link.id || (link.id === "store" && activeTab === "game_details");
                  return (
                    <button
                      key={link.id}
                      onClick={() => handleNavigateTab(link.id)}
                      className={`w-full text-left rounded-xl px-4 py-3 text-sm font-bold flex items-center justify-between ${
                        isActive
                          ? "bg-slate-900 text-cyan-400 border border-slate-850"
                          : "text-slate-400 hover:bg-slate-900/40 hover:text-white"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <ChevronRight className="h-4 w-4 text-cyan-500" />}
                    </button>
                  );
                })}
                <div className="pt-4 border-t border-slate-900">
                  <a
                    href="http://www.youtube.com/@rangeragamingstudio5210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 border border-slate-800 px-4 py-3 text-sm font-bold text-white hover:bg-slate-800"
                  >
                    <Youtube className="h-5 w-5 text-red-500" />
                    <span>Watch Rangera Gaming Studio</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content View Frame */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + (selectedGameId || "")}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "home" && (
              <Home 
                games={GAMES_LIST} 
                onNavigateToGame={handleNavigateToGame}
                onNavigateToTab={handleNavigateTab}
              />
            )}
            
            {activeTab === "updates" && (
              <Updates updates={UPDATES_LIST} />
            )}

            {activeTab === "store" && (
              <GamesStore 
                games={GAMES_LIST} 
                onSelectGame={handleNavigateToGame} 
              />
            )}

            {activeTab === "game_details" && selectedGame && (
              <GameDetails 
                game={selectedGame} 
                onBack={() => handleNavigateTab("store")} 
              />
            )}

            {activeTab === "patches" && (
              <PatchesMods />
            )}

            {activeTab === "help" && (
              <Help faqs={FAQS_LIST} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer block */}
      <footer className="border-t border-slate-900 bg-slate-950 mt-16 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-slate-900">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-display font-extrabold text-white">RANOX Studio</span>
              </div>
              <p className="text-xs text-slate-500 max-w-sm">
                Managed by Yuvraj Rangera. Powering your gaming experiences with state-of-the-art secure android patches and utility guides.
              </p>
            </div>

            {/* Quick links footer */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
              <button onClick={() => handleNavigateTab("home")} className="text-slate-450 hover:text-cyan-400 transition-colors">Home</button>
              <button onClick={() => handleNavigateTab("updates")} className="text-slate-450 hover:text-cyan-400 transition-colors">Updates</button>
              <button onClick={() => handleNavigateTab("store")} className="text-slate-450 hover:text-cyan-400 transition-colors">Games Store</button>
              <button onClick={() => handleNavigateTab("patches")} className="text-slate-450 hover:text-cyan-400 transition-colors">Patches & Mods</button>
              <button onClick={() => handleNavigateTab("help")} className="text-slate-450 hover:text-cyan-400 transition-colors">Help Centre</button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-mono">
            <div>
              © 2026 RGS. All rights reserved by RANOX-RGS.
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 bg-slate-900/40 px-3.5 py-1 rounded-full border border-slate-900">
              <Cookie className="h-3.5 w-3.5 text-yellow-500 animate-spin" style={{ animationDuration: "10s" }} />
              <span>Cookies are 100% safe & trusted</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Acknowledgment Cookie Policy */}
      <AnimatePresence>
        {!cookieBannerDismissed && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm rounded-2xl border border-slate-800 bg-slate-900/95 p-6 backdrop-blur-md shadow-2xl space-y-4"
          >
            <div className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                <Cookie className="h-5 w-5" />
              </div>
              <div className="space-y-1 text-xs">
                <h4 className="font-bold text-white">Our Cookies are Safe 🍪</h4>
                <p className="text-slate-400 leading-normal">
                  RANOX-RGS uses standard non-intrusive metadata variables in local memory to save browsing preferences and stabilize high-fidelity cheat lists.
                </p>
              </div>
            </div>
            <div className="flex justify-end pt-1">
              <button
                onClick={() => setCookieBannerDismissed(true)}
                className="rounded-lg bg-cyan-500 hover:bg-cyan-400 px-4 py-2 text-[10px] font-bold text-slate-950 uppercase tracking-wider transition-all"
              >
                CONFIRM & ACCEPT
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
