import { motion } from "motion/react";
import { UpdateItem } from "../types";
import { Download, Calendar, Smartphone, Info, HardDrive, CircleCheck } from "lucide-react";

interface UpdatesProps {
  updates: UpdateItem[];
}

export default function Updates({ updates }: UpdatesProps) {
  return (
    <div className="space-y-12">
      {/* Page Header */}
      <div className="text-center md:text-left space-y-3">
        <h1 className="text-3xl font-extrabold font-sans tracking-tight text-white md:text-4xl">
          ⚡️ OX-Updates
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-2xl">
          Get direct access to the latest developer release files, changelogs, size footprints, and safe packages curated under RANOX Studio.
        </p>
      </div>

      {/* Main Updates Timeline */}
      <div className="relative border-l border-slate-800 pl-6 md:pl-10 ml-3 space-y-12">
        {updates.map((update, idx) => (
          <motion.div
            key={update.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="relative space-y-6 bg-slate-900/40 rounded-2xl border border-slate-800/80 p-6 md:p-8 hover:border-slate-700/80 transition-all"
          >
            {/* Timeline Dot Indicator */}
            <div className="absolute -left-[31px] md:-left-[47px] top-8 h-4 w-4 rounded-full border-2 border-cyan-400 bg-slate-950 shadow-[0_0_10px_#22d3ee]" />

            {/* Title Block */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="inline-block rounded-md bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 text-xs font-mono text-cyan-400 font-semibold mb-2">
                  {update.version}
                </span>
                <h2 className="text-2xl font-bold font-sans text-white">
                  {update.title}
                </h2>
                <p className="text-slate-500 text-xs font-mono mt-1">
                  Presented by {update.presenter}
                </p>
              </div>

              {/* Status Pills */}
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1 text-slate-300 border border-slate-700">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                  <span>{update.lastUpdate}</span>
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1 text-slate-300 border border-slate-700">
                  <Smartphone className="h-3.5 w-3.5 text-yellow-500" />
                  <span>{update.supports}</span>
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1 text-slate-300 border border-slate-700">
                  <HardDrive className="h-3.5 w-3.5 text-purple-400" />
                  <span>{update.size}</span>
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-slate-950/40 rounded-xl p-4 border border-slate-850 text-sm text-slate-300 leading-relaxed flex gap-3">
              <Info className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
              <p>{update.about}</p>
            </div>

            {/* Features (What's New) */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                What's new inside this build:
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {update.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex gap-2.5 items-start text-sm text-slate-300">
                    <CircleCheck className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Download Call to Action */}
            <div className="pt-4 border-t border-slate-800/60 flex flex-wrap gap-4 items-center justify-between">
              <div className="text-xs text-slate-500">
                ✔️ Tested 100% Virus-free and safe under RANOX-RGS procedures.
              </div>
              <a
                href={update.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-yellow-500 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-yellow-500/10 transition-all hover:scale-105 hover:bg-yellow-400"
              >
                <Download className="h-4.5 w-4.5" />
                <span>DOWNLOAD FILE (APK)</span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
