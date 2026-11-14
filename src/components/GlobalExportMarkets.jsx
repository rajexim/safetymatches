import React, { useState, useMemo } from 'react';
import { Globe, Search, Anchor, Sparkles } from 'lucide-react';
import exportCountries from '../data/export-countries.json';

const REGIONS = [
  { id: 'All', label: 'All Continents', countKey: 'all' },
  { id: 'Africa', label: 'Africa', countKey: 'Africa' },
  { id: 'Americas', label: 'Americas', countKey: 'Americas' },
  { id: 'Europe', label: 'Europe', countKey: 'Europe' },
  { id: 'Middle East', label: 'Middle East', countKey: 'Middle East' },
  { id: 'Asia Pacific', label: 'Asia Pacific', countKey: 'Asia' }
];

export default function GlobalExportMarkets({ onOpenRfq }) {
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredCountry, setHoveredCountry] = useState(null);
  const [activeCountry, setActiveCountry] = useState(null);

  // Region filtering helper
  const isCountryInRegion = (country, regionId) => {
    if (regionId === 'All') return true;
    if (regionId === 'Asia Pacific') return country.region.includes('Asia');
    return country.region.includes(regionId);
  };

  // Region counts
  const regionCounts = useMemo(() => {
    const counts = { All: exportCountries.length };
    REGIONS.forEach((r) => {
      if (r.id === 'All') return;
      counts[r.id] = exportCountries.filter((c) => isCountryInRegion(c, r.id)).length;
    });
    return counts;
  }, []);

  // Filtered countries based on active region tab and search query
  const filteredCountries = useMemo(() => {
    return exportCountries.filter((c) => {
      const inRegion = isCountryInRegion(c, selectedRegion);
      const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
                            c.region.toLowerCase().includes(searchTerm.toLowerCase().trim());
      return inRegion && matchesSearch;
    });
  }, [selectedRegion, searchTerm]);

  return (
    <section className="bg-white rounded-3xl border border-amber-200/90 shadow-xl overflow-hidden my-12">
      
      {/* 1. Header & Executive Overview */}
      <div className="p-6 sm:p-8 lg:p-10 border-b border-slate-100 bg-gradient-to-b from-amber-50/30 via-white to-white">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-amber-900 bg-gradient-to-r from-amber-100 to-yellow-100 px-4 py-1.5 rounded-full border border-amber-300 shadow-2xs mb-4">
              <Globe className="w-4 h-4 text-amber-600 shrink-0" />
              <span>International Supply Chain • 52 Verified Export Markets</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 font-heading tracking-tight leading-tight">
              Our Global Export <span className="flame-gradient-text">Presence</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              From our ISO 9001:2015 manufacturing plant in Sivakasi, Tamil Nadu, Glovel Matches LLP dispatches Full Container Loads (FCL) of wooden, wax, barbeque, and custom promotional matchboxes to importers across 52+ countries worldwide through Tuticorin Sea Port.
            </p>
          </div>

          {/* Quick Metrics Badge Strip */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-amber-200/80 shadow-xs text-center min-w-[110px]">
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 font-heading">52+</div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-600 mt-0.5">Destinations</div>
            </div>
            <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-amber-200/80 shadow-xs text-center min-w-[110px]">
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">5</div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-600 mt-0.5">Continents</div>
            </div>
            <div className="bg-amber-500/10 p-3.5 sm:p-4 rounded-2xl border border-amber-300 text-center min-w-[120px]">
              <div className="text-sm sm:text-base font-extrabold text-amber-900 flex items-center justify-center gap-1.5">
                <Anchor className="w-4 h-4 text-amber-700" />
                <span>Tuticorin</span>
              </div>
              <div className="text-[11px] font-bold text-amber-800 mt-0.5">Direct VOC Port</div>
            </div>
          </div>
        </div>

        {/* 2. Interactive Region Filter Tabs & Search Bar */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Region Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {REGIONS.map((region) => {
              const isSelected = selectedRegion === region.id;
              const count = regionCounts[region.id] || 0;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => {
                    setSelectedRegion(region.id);
                    setActiveCountry(null);
                  }}
                  className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-slate-950 shadow-md shadow-amber-500/25 ring-2 ring-amber-400/50 scale-[1.02]'
                      : 'bg-white hover:bg-amber-50 text-slate-700 hover:text-amber-900 border border-slate-200 hover:border-amber-400'
                  }`}
                >
                  <span>{region.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono ${
                      isSelected
                        ? 'bg-slate-950/20 text-slate-950 font-black'
                        : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Country Search */}
          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search export country..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 hover:bg-white focus:bg-white border border-slate-200 focus:border-amber-500 text-xs sm:text-sm font-semibold rounded-xl pl-10 pr-10 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20 transition-all"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Filtered Country Cards Grid */}
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2.5">
              <span>Verified Export Destinations in {selectedRegion === 'All' ? 'Worldwide Markets' : selectedRegion}</span>
              <span className="text-xs sm:text-sm font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 font-mono">
                {filteredCountries.length}
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Select any country card below to highlight its shipping destination marker on the interactive world map.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenRfq(`Export Inquiry - ${selectedRegion} Region`)}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs sm:text-sm shadow-md transition-all cursor-pointer hover:scale-[1.02]"
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            <span>Request Container Freight Quote</span>
          </button>
        </div>

        {/* Responsive Grid: 2 cols on mobile, 3 on tablet, 4 on small desktop, 5-6 on wide desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
          {filteredCountries.map((c) => {
            const isHovered = hoveredCountry?.code === c.code;
            const isActive = activeCountry?.code === c.code;

            return (
              <div
                key={c.name}
                onMouseEnter={() => setHoveredCountry(c)}
                onMouseLeave={() => setHoveredCountry(null)}
                onClick={() => handleCountrySelect(c)}
                className={`group relative bg-white rounded-2xl p-3.5 sm:p-4 border transition-all duration-200 flex items-center gap-3 cursor-pointer overflow-hidden ${
                  isActive
                    ? 'border-amber-600 ring-2 ring-amber-500/40 shadow-md bg-amber-50/20'
                    : isHovered
                    ? 'border-amber-500 shadow-md -translate-y-0.5 bg-gradient-to-b from-amber-50/30 to-white'
                    : 'border-slate-200/90 hover:border-amber-400 shadow-2xs hover:shadow-sm'
                }`}
              >
                {/* Subtle Top Dark-Gold Accent Line on Hover */}
                <div
                  className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 transition-opacity duration-200 ${
                    isHovered || isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Country Flag Container */}
                <div className="w-11 h-7.5 sm:w-12 sm:h-8 rounded-md overflow-hidden shrink-0 border border-slate-200/90 shadow-2xs bg-slate-100 flex items-center justify-center">
                  <img
                    src={c.flag || `https://flagcdn.com/w80/${c.code}.png`}
                    alt={`Flag of ${c.name}, safety match export buyer destination`}
                    width="48"
                    height="32"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.style.opacity = '0.7';
                    }}
                  />
                </div>

                {/* Country Name & Region */}
                <div className="min-w-0 flex-1">
                  <div
                    className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-amber-800 transition-colors truncate"
                    title={c.name}
                  >
                    {c.name}
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-semibold text-slate-500 group-hover:text-amber-700/80 truncate mt-0.5">
                    {c.region}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty Search State */}
        {filteredCountries.length === 0 && (
          <div className="text-center py-16 px-4 bg-slate-50/80 rounded-2xl border border-dashed border-slate-200">
            <Globe className="w-10 h-10 text-amber-500/50 mx-auto mb-3" />
            <h4 className="text-base font-extrabold text-slate-800">No export markets found</h4>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
              No matching countries found for "{searchTerm}" in the {selectedRegion} region. Try clearing your search term or select "All Continents".
            </p>
            <button
              type="button"
              onClick={() => { setSearchTerm(''); setSelectedRegion('All'); }}
              className="mt-4 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-600 transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

    </section>
  );
}
