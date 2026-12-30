"use client";

import { useState, useMemo, useRef, useEffect } from "react";

type FilterState = {
  level: string;
  region: string[];
  operator: string;
};

type CountryOption = {
  country_id: number;
  country_name: string;
};

type Props = {
  filters?: FilterState;
  onChange?: (filters: FilterState) => void;
  countryOptions?: CountryOption[];
};

export default function FilterPanel({
  filters = { level: "ALL", region: [], operator: "" },
  onChange = () => {},
  countryOptions = [],
}: Props) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredCountries = useMemo(() => {
    return countryOptions.filter((c) =>
      c.country_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [countryOptions, searchTerm]);

  // ✅ SINGLE SELECT (minimal change)
  const toggleCountry = (id: string) => {
    onChange({
      ...filters,
      region: filters.region.includes(id) ? [] : [id],
    });
  };

  const selectedCount = filters.region.length;

  const selectedLabel = useMemo(() => {
    if (selectedCount === 0) return "Select Country";

    const selected = countryOptions.find(
      (c) => String(c.country_id) === filters.region[0]
    );

    return selected?.country_name || "Select Country";
  }, [filters.region, countryOptions]);

  return (
    <div className="hud-glass px-3 py-2.5 md:px-3.5 md:py-2.5 rounded-xl flex flex-col sm:flex-row gap-2 sm:gap-2.5 items-stretch sm:items-center w-full md:w-auto z-40">
        
      <div className="relative w-full sm:w-auto" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`text-xs px-3 py-1.5 rounded-lg w-full sm:w-52 text-left flex justify-between items-center transition
          
          ${
            selectedCount > 0
              ? "bg-[#04080F] border border-emerald-400 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.35)]"
              : "bg-[#04080F]/90 border border-slate-700/80 text-slate-200 hover:border-emerald-500/50"
          }`}
        >
          <span className="truncate">
            {selectedLabel}
          </span>

          <span className="text-[10px] opacity-60">
            {isOpen ? "▲" : "▼"}
          </span>
        </button>

        {isOpen && (
          <div className="absolute top-11 left-0 w-full sm:w-64 bg-[#070B12] border border-emerald-500/30 rounded-lg shadow-2xl flex flex-col z-50">
            <input
              autoFocus
              placeholder="Search countries..."
              className="p-2.5 text-xs bg-[#0B111A] border-b border-slate-800 outline-none text-white rounded-t-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="max-h-60 overflow-y-auto p-1">
              {filteredCountries.map((c) => {
                const id = String(c.country_id);
                return (
                  <label
                    key={id}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-emerald-500/10 cursor-pointer text-xs text-slate-200 rounded"
                  >
                    <input
                      type="checkbox"
                      checked={filters.region.includes(id)}
                      onChange={() => toggleCountry(id)}
                      className="accent-emerald-400"
                    />
                    {c.country_name}
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* OPERATOR SEARCH */}
      <input
        placeholder="Search operator..."
        value={filters.operator}
        onChange={(e) => onChange({ ...filters, operator: e.target.value })}
        className={`text-xs px-3 py-1.5 rounded-lg w-full sm:w-44 outline-none transition-all duration-200
          ${
            filters.operator && filters.operator !== ""
              ? "bg-[#04080F] border border-emerald-400 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.35)]"
              : "bg-[#04080F]/90 border border-slate-700/80 text-slate-200 focus:border-emerald-500/60"
          }
        `}
      />
    </div>
  );
}