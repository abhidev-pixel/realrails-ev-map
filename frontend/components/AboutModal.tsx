"use client";

type AboutModalProps = {
  isOpen: boolean;
  onClose: () => void;
  totalStations?: number;
  countriesCount?: number;
  operatorsCount?: number;
};

export function AboutModal({
  isOpen,
  onClose,
  totalStations = 266621,
  countriesCount = 125,
  operatorsCount = 893,
}: AboutModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-slide-in"
      onClick={onClose}
    >
      <div
        className="hud-glass w-full max-w-lg rounded-xl p-6 text-slate-100 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-emerald-500/20 pb-4 mb-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-emerald-400 uppercase mb-1">
              SYSTEM METADATA // PHASE 0
            </p>
            <h2 className="text-xl font-semibold tracking-tight text-white">
              VoltStream Command
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Global EV Charging Telemetry &amp; Infrastructure Intelligence
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="text-slate-400 hover:text-emerald-400 border border-slate-700/70 hover:border-emerald-500/50 rounded-md px-2.5 py-1 text-xs font-mono transition"
          >
            ESC / ×
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs mb-5">
          <MetaItem label="Application Name" value="VoltStream Command" />
          <MetaItem label="Theme Name" value="Obsidian Pulse" accent="emerald" />
          <MetaItem label="Developer Name" value="Abhidev" />
          <MetaItem label="Batch Number" value="Real Rails — Batch 7" />
          <MetaItem
            label="Dataset Summary"
            value={`${totalStations.toLocaleString()} stations · ${countriesCount} countries · ${operatorsCount} operators`}
          />
          <MetaItem
            label="Version"
            value="v2.0 — Cinematic Rail Transformation"
          />
        </div>

        <div className="space-y-3 text-xs border-t border-slate-800/80 pt-4 mb-5">
          <div>
            <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase block mb-1">
              Technology Stack
            </span>
            <p className="text-slate-200 leading-relaxed">
              Next.js 16 · React 19 · TypeScript · Tailwind CSS · MapLibre GL ·
              FastAPI · Pandas · Railway &amp; Vercel
            </p>
          </div>

          <div>
            <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase block mb-1">
              Project Purpose
            </span>
            <p className="text-slate-300 leading-relaxed">
              Transforms the baseline EV Charging Network dashboard into a
              full-screen cinematic intelligence interface with interactive
              station telemetry while preserving all FastAPI endpoints, live
              filters, and OpenChargeMap data flows.
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/5 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-emerald-400 uppercase">
              Designed and transformed by
            </p>
            <p className="text-sm font-medium text-white">
              Abhidev · Real Rails — Batch 7
            </p>
          </div>
          <span className="font-mono text-[10px] text-amber-400 border border-amber-500/40 px-2.5 py-1 rounded-sm self-start sm:self-auto">
            OBSIDIAN PULSE
          </span>
        </div>
      </div>
    </div>
  );
}

function MetaItem({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "emerald";
}) {
  return (
    <div className="rounded-lg border border-slate-800/80 bg-slate-950/60 px-3 py-2.5">
      <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase mb-0.5">
        {label}
      </div>
      <div
        className={`font-medium ${
          accent === "emerald" ? "text-emerald-400" : "text-slate-100"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
