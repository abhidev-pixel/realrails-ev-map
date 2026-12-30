"use client";

export type SelectedStation = {
  id?: number;
  name?: string;
  country_id?: number;
  country_name?: string;
  operator_id?: number;
  operator_name?: string;
  usage_type?: number;
  lat: number;
  lng: number;
};

interface TopbarProps {
  stationCount: number;
  dataSource: string;
  isLoading: boolean;
  isPanelOpen: boolean;
  onTogglePanel: () => void;
  onOpenAbout: () => void;
}

export function Topbar({
  stationCount,
  dataSource,
  isLoading,
  isPanelOpen,
  onTogglePanel,
  onOpenAbout,
}: TopbarProps) {
  return (
    <header className="hud-glass h-14 rounded-xl flex items-center px-3 md:px-5 gap-2 md:gap-3 shrink-0 z-40">
      <div className="flex items-center gap-2.5 shrink-0">
        <div
          className={`w-2.5 h-2.5 rounded-full ${
            isLoading
              ? "bg-amber-400 animate-pulse"
              : "bg-emerald-400 animate-pulse-glow"
          }`}
        />

        <div className="flex flex-col leading-none">
          <span className="text-xs md:text-sm font-semibold tracking-wider text-white">
            VOLTSTREAM COMMAND
          </span>
          <span className="font-mono text-[9px] tracking-[0.2em] text-emerald-400/90 hidden sm:block mt-0.5">
            OBSIDIAN PULSE · GLOBAL EV TELEMETRY
          </span>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-1.5 md:gap-2 shrink-0">
        {isLoading ? (
          <span className="font-mono text-[10px] border border-amber-500/60 text-amber-400 px-2 md:px-2.5 py-1 rounded-md tracking-widest">
            SYNCING...
          </span>
        ) : (
          <span className="font-mono text-[11px] text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-md whitespace-nowrap">
            {stationCount.toLocaleString()} nodes
          </span>
        )}

        <span
          className={`hidden md:inline-block font-mono text-[10px] border px-2.5 py-1 rounded-md tracking-widest ${
            dataSource === "OpenChargeMap"
              ? "border-emerald-500/40 text-emerald-300"
              : "border-amber-500/40 text-amber-300"
          }`}
        >
          {dataSource === "OpenChargeMap" ? "OCM LIVE" : "MOCK DATA"}
        </span>

        <button
          onClick={onTogglePanel}
          className={`font-mono text-[10px] md:text-[11px] px-2.5 md:px-3 py-1.5 rounded-md tracking-wider border transition ${
            isPanelOpen
              ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.35)]"
              : "bg-slate-900/70 border-slate-700 text-slate-200 hover:border-emerald-400/60 hover:text-emerald-300"
          }`}
        >
          {isPanelOpen ? "CLOSE INTEL" : "INTELLIGENCE"}
        </button>

        <button
          onClick={onOpenAbout}
          className="font-mono text-[10px] md:text-[11px] px-2.5 md:px-3 py-1.5 rounded-md tracking-wider border border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 transition"
        >
          ABOUT
        </button>
      </div>
    </header>
  );
}
