"use client";

import { Reveal } from "@/components/ui/Reveal";
import { useEffect, useState } from "react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { TerminalLog } from "@/components/ui/TerminalLog";
import { SquadRoutes } from "./engine/SquadRoutes";
import { LifecycleProtocol } from "./engine/LifecycleProtocol";
import { STAGES, ACTIVE_MISSIONS as MISSIONS, LOGS } from "@/data/missions";

// Stable pre-generated values — no Math.random() in render
const BARS = [
  { h: 45, d: 0.0 }, { h: 72, d: 0.1 }, { h: 28, d: 0.2 },
  { h: 88, d: 0.3 }, { h: 55, d: 0.4 }, { h: 33, d: 0.5 },
  { h: 91, d: 0.6 }, { h: 62, d: 0.7 }, { h: 40, d: 0.8 },
  { h: 78, d: 0.9 }, { h: 50, d: 1.0 }, { h: 65, d: 1.1 },
];

export function ProductionEngine() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="engine" className="py-32 bg-zinc-950 border-y border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-px h-full bg-white/5 hidden lg:block mr-[33%]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-lab-500/10 via-zinc-950/0 to-transparent pointer-events-none" />

      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30 30 0zm0 15l15 15-15 15-15-15L30 15z' fill='%23ffffff' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          label="Operations // Live Command Center"
          title="Live Ops."
          description="The industrial core of Mission Lab. Watch raw briefs transform into market-ready assets through verified squad pipelines."
        >
          {/* System Waveform — animation via CSS class, delay via CSS var only */}
          <div className="hidden md:flex items-end gap-1 h-12 pt-12">
            {BARS.map((bar, i) => (
              <div
                key={i}
                className={`w-1 bg-lab-500 origin-bottom${mounted ? " velocity-bar" : ""}`}
                style={{
                  height: mounted ? `${bar.h}%` : "40%",
                  // Only ONE style property here — no shorthand conflict
                  ["--bar-delay" as string]: `${bar.d}s`,
                }}
              />
            ))}
            <span className="text-[10px] font-mono text-lab-500 ml-4 tracking-widest uppercase">Velocity</span>
          </div>
        </SectionHeader>

        <div className="grid lg:grid-cols-3 gap-1 grid-flow-row-dense overflow-hidden border border-white/10 group/grid">
          <SquadRoutes missions={MISSIONS} />

          <div className="bg-zinc-950 p-8 md:p-12 border-l border-white/10 flex flex-col justify-between">
            <LifecycleProtocol stages={STAGES} />

            <div className="mt-20 pt-8 border-t border-white/5">
              <TerminalLog logs={LOGS} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
