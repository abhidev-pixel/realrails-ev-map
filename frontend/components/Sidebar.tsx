"use client";

import { useEffect, useState } from "react";
import type { SelectedStation } from "@/components/Topbar";

type Props = {
  metrics: {
    total_stations: number;
    dc_fast: number;
    operators: number;
    countries: number;
  };
  onRefresh?: () => void;
  topOperators?: {
    operator_name?: string;
    operator_id?: string | number;
    count: number;
  }[];
  isOpen: boolean;
  onClose: () => void;
  selectedStation?: SelectedStation | null;
  onClearStation?: () => void;
  filterContext?: string;
};

function describeUsageType(usageType?: number) {
  if (usageType === 3 || usageType === 4 || usageType === 5) {
    return { label: "DC Fast / High-Power", isFast: true };
  }
  if (usageType === 1) return { label: "Level 1 / Public", isFast: false };
  if (usageType === 2) return { label: "Level 2 / Standard", isFast: false };
  if (usageType === 6) return { label: "Private / Restricted", isFast: false };
  return { label: "Standard Network Node", isFast: false };
}

export function Sidebar({
  metrics,
  onRefresh,
  topOperators = [],
  isOpen,
  onClose,
  selectedStation,
  onClearStation,
  filterContext,
}: Props) {
  const API = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

  const [localOperators, setLocalOperators] = useState<
    { operator_name?: string; operator_id?: string | number; count: number }[]
  >([]);

  useEffect(() => {
    if (topOperators.length > 0) return;

    const fetchOperators = async () => {
      try {
        const res = await fetch(`${API}/api/top-operators`);

        if (!res.ok) {
          setLocalOperators([]);
          return;
        }

        const data = await res.json();
        setLocalOperators(Array.isArray(data) ? data : []);
      } catch {
        setLocalOperators([]);
      }
    };

    fetchOperators();
  }, [topOperators, API]);

  const operatorsToShow =
    topOperators.length > 0 ? topOperators : localOperators;

  const unknownOperator = operatorsToShow.find(
    (op) => String(op.operator_id) === "0"
  );

  const validOperators = operatorsToShow
    .filter((op) => String(op.operator_id) !== "0")
    .sort((a, b) => (b.count ?? 0) - (a.count ?? 0));

  const finalOperators = unknownOperator
    ? [
        { ...unknownOperator, operator_name: "Independent" },
        ...validOperators,
      ]
    : validOperators;

  const usageInfo = describeUsageType(selectedStation?.usage_type);

  return (
    <aside
      className={`fixed top-20 right-3 bottom-3 w-[calc(100vw-1.5rem)] sm:w-[390px] hud-glass rounded-xl flex flex-col z-40 transition-transform duration-300 ease-out ${
        isOpen ? "translate-x-0" : "translate-x-[120%] pointer-events-none"
      }`}
    >
      {/* Drawer Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-emerald-500/20 shrink-0">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-emerald-400 uppercase">
            SLIDE-OVER INTELLIGENCE
          </p>
          <h2 className="text-sm font-semibold text-white">
            VoltStream Telemetry
          </h2>
        </div>

        <button
          onClick={onClose}
          aria-label="Close intelligence panel"
          className="font-mono text-xs text-slate-300 hover:text-emerald-300 border border-slate-700/80 hover:border-emerald-400/60 rounded-md px-2.5 py-1 transition"
        >
          × CLOSE
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
        {/* SELECTED STATION TELEMETRY */}
        {selectedStation && (
          <div className="rounded-lg border border-emerald-400/40 bg-emerald-500/10 p-4 animate-slide-in">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-emerald-300 uppercase">
                  SELECTED STATION #{selectedStation.id ?? "N/A"}
                </p>
                <h3 className="text-sm font-semibold text-white mt-0.5">
                  {selectedStation.name || "EV Charging Station"}
                </h3>
              </div>
              {onClearStation && (
                <button
                  onClick={onClearStation}
                  className="font-mono text-[10px] text-slate-300 hover:text-white border border-slate-700 rounded px-2 py-0.5"
                >
                  CLEAR
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs mt-3">
              <div className="bg-slate-950/60 rounded p-2 border border-slate-800/80">
                <span className="text-[10px] text-slate-400 block">
                  Operator
                </span>
                <span className="text-slate-100 font-medium truncate block">
                  {selectedStation.operator_name &&
                  selectedStation.operator_name !== "0"
                    ? selectedStation.operator_name
                    : "Independent"}
                </span>
              </div>

              <div className="bg-slate-950/60 rounded p-2 border border-slate-800/80">
                <span className="text-[10px] text-slate-400 block">
                  Country
                </span>
                <span className="text-slate-100 font-medium truncate block">
                  {selectedStation.country_name || "Unknown"}
                </span>
              </div>

              <div className="bg-slate-950/60 rounded p-2 border border-slate-800/80">
                <span className="text-[10px] text-slate-400 block">
                  Classification
                </span>
                <span
                  className={`font-medium ${
                    usageInfo.isFast ? "text-amber-300" : "text-emerald-300"
                  }`}
                >
                  {usageInfo.label}
                </span>
              </div>

              <div className="bg-slate-950/60 rounded p-2 border border-slate-800/80">
                <span className="text-[10px] text-slate-400 block">
                  Coordinates
                </span>
                <span className="font-mono text-[11px] text-slate-200">
                  {selectedStation.lat.toFixed(3)}, {selectedStation.lng.toFixed(3)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* FILTER CONTEXT */}
        {filterContext && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-3 py-2 text-xs text-amber-200 flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-wider uppercase text-amber-400">
              Active Filter
            </span>
            <span className="truncate ml-2">{filterContext}</span>
          </div>
        )}

        {/* SECTION A — NETWORK METRICS */}
        <div>
          <p className="font-mono text-[10px] tracking-widest text-slate-400 uppercase mb-3">
            NETWORK OVERVIEW · OBSIDIAN PULSE
          </p>

          <div className="grid grid-cols-2 gap-3">
            <MetricCard
              label="Total Stations"
              value={(metrics.total_stations ?? 0).toLocaleString()}
              accent="emerald"
            />
            <MetricCard
              label="Public / DC Nodes"
              value={(metrics.dc_fast ?? 0).toLocaleString()}
              accent="amber"
            />
            <MetricCard
              label="Operators"
              value={(metrics.operators ?? 0).toLocaleString()}
            />
            <MetricCard
              label="Network Density"
              value={(metrics.countries ?? 0).toLocaleString()}
            />
          </div>
        </div>

        {/* SECTION B — WHY THIS MATTERS */}
        <div className="border-t border-slate-800/80 pt-4">
          <p className="font-mono text-[10px] tracking-widest text-slate-400 uppercase mb-2">
            INFRASTRUCTURE INSIGHT
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            EV charging infrastructure forms the operational backbone of electric
            mobility. Click any node on the map to inspect station telemetry,
            or filter by country and operator to evaluate regional coverage.
          </p>
        </div>

        {/* SECTION C — TOP OPERATORS */}
        <div className="border-t border-slate-800/80 pt-4">
          <p className="font-mono text-[10px] tracking-widest text-slate-400 uppercase mb-3">
            WHO CONTROLS THE RAIL
          </p>

          {finalOperators.length === 0 ? (
            <p className="text-xs text-slate-400">No data available</p>
          ) : (
            <div className="space-y-2">
              {finalOperators.map((op, i) => {
                let label = op.operator_name;

                if (!label || label.trim() === "") {
                  label =
                    String(op.operator_id) === "0"
                      ? "Independent / Unassigned"
                      : String(op.operator_id);
                }

                return (
                  <div
                    key={i}
                    className="flex justify-between items-center text-xs bg-slate-950/50 border border-slate-800/60 rounded px-3 py-1.5"
                  >
                    <span className="text-slate-100 truncate pr-2">{label}</span>
                    <span className="font-mono text-emerald-400 shrink-0">
                      {(op.count ?? 0).toLocaleString()}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* SECTION D — DATA CONTROLS */}
        <div className="border-t border-slate-800/80 pt-4">
          <p className="font-mono text-[10px] tracking-widest text-slate-400 uppercase mb-3">
            DATA CONTROLS
          </p>

          <div className="flex gap-3">
            <button
              onClick={onRefresh}
              className="flex-1 font-mono text-[11px] border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 px-3 py-2 rounded-md hover:bg-emerald-500/20 transition"
            >
              REFRESH
            </button>

            <a
              href={`${API}/api/stations/csv`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 font-mono text-[11px] border border-slate-700 bg-slate-900/70 text-slate-200 px-3 py-2 rounded-md text-center hover:border-emerald-400/60 hover:text-emerald-300 transition"
            >
              DOWNLOAD CSV
            </a>
          </div>
        </div>

        {/* DEVELOPER SIGNATURE */}
        <div className="border-t border-slate-800/80 pt-3 pb-1 text-center">
          <p className="font-mono text-[10px] text-slate-400">
            Designed and transformed by{" "}
            <span className="text-emerald-400 font-semibold">Abhidev</span> ·
            Real Rails — Batch 7
          </p>
        </div>
      </div>
    </aside>
  );
}

function MetricCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "emerald" | "amber";
}) {
  const colorClass =
    accent === "emerald"
      ? "text-emerald-400"
      : accent === "amber"
      ? "text-amber-400"
      : "text-white";

  return (
    <div className="bg-slate-950/65 border border-slate-800/80 rounded-lg p-3">
      <p className={`text-sm font-semibold font-mono ${colorClass}`}>{value}</p>
      <p className="text-[11px] text-slate-400 mt-1">{label}</p>
    </div>
  );
}
