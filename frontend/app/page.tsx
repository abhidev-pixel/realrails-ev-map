"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Topbar, type SelectedStation } from "@/components/Topbar";
import FilterPanel from "@/components/Filterpanel";
import { AboutModal } from "@/components/AboutModal";

const MapStage = dynamic(() => import("@/components/MapStage"), {
  ssr: false,
});

type CountryOption = {
  country_id: number;
  country_name: string;
};

export default function Page() {
  const API = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

  const [stationCount, setStationCount] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);

  const [filters, setFilters] = useState({
    level: "ALL",
    region: [] as string[],
    operator: "",
  });

  const [operatorId, setOperatorId] = useState<number | null>(null);
  const [backendMetrics, setBackendMetrics] = useState<any>(null);
  const [countries, setCountries] = useState<CountryOption[]>([]);
  const [topOperators, setTopOperators] = useState<any[]>([]);
  const [filteredTotal, setFilteredTotal] = useState<number | null>(null);

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [selectedStation, setSelectedStation] =
    useState<SelectedStation | null>(null);

  const triggerRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await fetch(`${API}/api/metrics`);
        const data = await res.json();
        setBackendMetrics(data);
      } catch {
        setBackendMetrics(null);
      }
    };

    fetchMetrics();
  }, [refreshKey, API]);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch(`${API}/api/filters/countries`);
        const data = await res.json();
        setCountries(data);
      } catch {}
    };

    fetchCountries();
  }, [API]);

  useEffect(() => {
    const fetchOperator = async () => {
      const q = filters.operator?.trim();

      if (!q) {
        setOperatorId(null);
        return;
      }

      try {
        const res = await fetch(`${API}/api/filters/operators?q=${q}`);

        if (!res.ok) {
          setOperatorId(null);
          return;
        }

        const data = await res.json();

        if (!Array.isArray(data) || data.length === 0) {
          setOperatorId(null);
          return;
        }

        const exact = data.find(
          (op: any) => op.operator_name?.toLowerCase() === q.toLowerCase()
        );

        if (exact) {
          setOperatorId(exact.operator_id);
          return;
        }

        const startsWith = data.find((op: any) =>
          op.operator_name?.toLowerCase().startsWith(q.toLowerCase())
        );

        if (startsWith) {
          setOperatorId(startsWith.operator_id);
          return;
        }

        setOperatorId(data[0].operator_id);
      } catch {
        setOperatorId(null);
      }
    };

    fetchOperator();
  }, [filters.operator, API]);

  useEffect(() => {
    const fetchTopOperators = async () => {
      try {
        let url = `${API}/api/top-operators`;
        const params = new URLSearchParams();

        if (filters.region.length > 0) {
          filters.region.forEach((id) => {
            const numericId = Number(id);
            if (!isNaN(numericId)) {
              params.append("country_id", numericId.toString());
            }
          });
        }

        if (operatorId) {
          params.append("operator_id", operatorId.toString());
        }

        if (params.toString()) {
          url += `?${params.toString()}`;
        }

        const res = await fetch(url);
        const data = await res.json();
        setTopOperators(Array.isArray(data) ? data : []);
      } catch {
        setTopOperators([]);
      }
    };

    fetchTopOperators();
  }, [filters, operatorId, API]);

  useEffect(() => {
    const fetchTotal = async () => {
      try {
        let url = `${API}/api/stations/count`;
        const params = new URLSearchParams();

        if (filters.region.length > 0) {
          filters.region.forEach((id) => {
            const numericId = Number(id);
            if (!isNaN(numericId)) {
              params.append("country_id", numericId.toString());
            }
          });
        }

        if (operatorId) {
          params.append("operator_id", operatorId.toString());
        }

        if (params.toString()) {
          url += `?${params.toString()}`;
        }

        const res = await fetch(url);
        const data = await res.json();
        setFilteredTotal(data?.total ?? 0);
      } catch {
        setFilteredTotal(null);
      }
    };

    fetchTotal();
  }, [filters, operatorId, API]);

  const isFiltered = filters.region.length > 0 || operatorId !== null;

  const totalStations = isFiltered
    ? filteredTotal ?? 0
    : backendMetrics?.total_stations ?? 0;

  const networkDensity =
    backendMetrics?.countries && backendMetrics?.countries > 0
      ? Math.floor(
          (backendMetrics.total_stations || 0) / backendMetrics.countries
        )
      : 0;

  const metrics = {
    total_stations: totalStations,
    dc_fast: isFiltered
      ? Math.floor(totalStations * 0.6)
      : backendMetrics?.dc_fast ?? Math.floor(stationCount * 0.6),
    operators: isFiltered
      ? topOperators.length
      : backendMetrics?.operators ?? 0,
    countries: networkDensity,
  };

  const selectedCountryName =
    filters.region.length > 0
      ? countries.find((c) => String(c.country_id) === filters.region[0])
          ?.country_name
      : undefined;

  const filterContext = [
    selectedCountryName,
    filters.operator?.trim() ? `Operator: ${filters.operator.trim()}` : "",
  ]
    .filter(Boolean)
    .join(" · ");

  const handleSelectStation = (station: SelectedStation) => {
    setSelectedStation(station);
    setIsPanelOpen(true);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#04060A] text-white">
      {/* FULL-SCREEN MAP CANVAS */}
      <div className="absolute inset-0 z-0">
        <MapStage
          key={refreshKey}
          onCountChange={setStationCount}
          onSelectStation={handleSelectStation}
          filters={{
            ...filters,
            operator: operatorId ? operatorId.toString() : "",
          }}
        />
      </div>

      {/* CINEMATIC AMBIENT VIGNETTE */}
      <div className="absolute inset-0 hud-vignette z-10" />

      {/* FLOATING TOP COMMAND BAR */}
      <div className="absolute top-3 left-3 right-3 z-40">
        <Topbar
          stationCount={stationCount}
          dataSource="OpenChargeMap"
          isLoading={!backendMetrics}
          isPanelOpen={isPanelOpen}
          onTogglePanel={() => setIsPanelOpen((prev) => !prev)}
          onOpenAbout={() => setIsAboutOpen(true)}
        />
      </div>

      {/* FLOATING FILTER DOCK */}
      <div className="absolute top-20 left-3 right-3 md:right-auto z-30">
        <FilterPanel
          filters={filters}
          onChange={setFilters}
          countryOptions={countries}
        />
      </div>

      {/* BOTTOM-LEFT TELEMETRY LEGEND & DEVELOPER SIGNATURE */}
      <div className="absolute bottom-3 left-3 right-14 sm:right-auto z-30 pointer-events-auto">
        <div className="hud-glass rounded-xl px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-[11px]">
          <div className="flex items-center gap-3 font-mono text-[10px]">
            <span className="flex items-center gap-1.5 text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Standard
            </span>
            <span className="flex items-center gap-1.5 text-amber-300">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              DC Fast
            </span>
            <span className="hidden md:inline text-slate-400">
              · Click any node for telemetry
            </span>
          </div>

          <div className="hidden sm:block w-px h-3.5 bg-slate-700/80" />

          <div className="font-mono text-[10px] text-slate-300">
            Designed &amp; transformed by{" "}
            <span className="text-emerald-400 font-semibold">Abhidev</span> ·
            Real Rails — Batch 7
          </div>
        </div>
      </div>

      {/* SLIDE-OVER INTELLIGENCE PANEL */}
      <Sidebar
        metrics={metrics}
        onRefresh={triggerRefresh}
        topOperators={topOperators}
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        selectedStation={selectedStation}
        onClearStation={() => setSelectedStation(null)}
        filterContext={filterContext}
      />

      {/* ABOUT / METADATA MODAL */}
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        totalStations={backendMetrics?.total_stations ?? 266621}
        countriesCount={backendMetrics?.countries ?? 125}
        operatorsCount={backendMetrics?.operators ?? 893}
      />
    </div>
  );
}
