import { motion } from "motion/react";
import { Download, Sparkles, AlertTriangle, ShieldAlert } from "lucide-react";

export default function PatchesMods() {
  return (
    <div className="space-y-12">
      {/* Page Header */}
      <div className="text-center md:text-left space-y-3">
        <h1 className="text-3xl font-extrabold font-sans tracking-tight text-white md:text-4xl">
          🛠️ Patches & Mods
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-2xl">
          Instantly customize and optimize your game configurations. Enhance simulation features, graphics settings, and visual layers safely.
        </p>
      </div>

      {/* Main Mods Display Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Indian Bikes Driving 3D Mod Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-6 md:p-8 hover:border-slate-700/80 transition-all"
        >
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-purple-500/[0.04] blur-[50px]" />
          
          <div className="space-y-4">
            <span className="inline-block rounded-md bg-purple-500/10 border border-purple-500/20 px-2.5 py-0.5 text-xs font-semibold text-purple-400">
              Active Customization
            </span>
            <h3 className="text-xl font-extrabold font-sans text-white group-hover:text-purple-300 transition-colors">
              Indian Bikes Driving 3D (Optimized Patches)
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Unlock pre-configured ultra graphics rendering, expanded vehicle lists, customized street spawn traffic ratios, robust stunt controls, and flawless high frame-rate parameters.
            </p>
            
            <div className="rounded-xl bg-slate-950 p-4 border border-slate-850 text-xs text-slate-500 space-y-2">
              <p className="font-semibold text-slate-350">Mod Specifications:</p>
              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                <div>• Version: v81 Engine</div>
                <div>• Category: Render Mod</div>
                <div>• Verified: 100% Secure</div>
                <div>• Target: Rohit Gaming</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between mt-8 pt-4 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-500">✔️ Includes complete smartphone cheater asset sheets.</span>
            <a
              href="https://www.google.com/url?q=https%3A%2F%2Fsites.google.com%2Fview%2Franox-rgs%2Fpatches-mods%2Findian-bikes-driving-3d&amp;sa=D&amp;sntz=1&amp;usg=AOvVaw1aaNXgLAoiylYpVijymEKi"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-purple-500/10 hover:bg-purple-500 hover:scale-105 transition-all"
            >
              <Download className="h-4.5 w-4.5" />
              <span>DOWNLOAD MOD</span>
            </a>
          </div>
        </motion.div>

        {/* Placeholder for future mods */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/[0.07] p-8 flex flex-col justify-center items-center text-center space-y-4"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/5 text-cyan-500/40">
            <Sparkles className="h-7 w-7" />
          </div>
          <div>
            <h4 className="font-bold text-slate-400 text-lg">More Mods Coming Soon</h4>
            <p className="text-slate-500 text-sm max-w-xs mt-1">
              Custom packages for Simcity Buildit and Game Changer 5 matches are currently undergoing compatibility verification and audit procedures.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Safety & Responsible Use Guideline */}
      <section className="rounded-2xl border border-amber-500/35 bg-amber-500/[0.02] p-6 flex flex-col md:flex-row gap-4 items-start select-none">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500">
          <ShieldAlert className="h-6 w-6 animate-pulse" />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold font-sans text-white text-base">Responsible Customization Guideline</h4>
          <p className="text-slate-300 text-sm leading-relaxed">
            All modifications shared inside RANOX-RGS are developed purely for technical education, custom graphics rendering, and personal gameplay enhancements. We strongly encourage honoring original game developers' privacy, safety policies, and official license structures. Never use mods to trigger unfair matches in online competitive lobbies.
          </p>
        </div>
      </section>
    </div>
  );
}
