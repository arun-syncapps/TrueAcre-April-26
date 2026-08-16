"use client";

import { Button } from "./ui/button";
import { track, EVENTS } from "@/lib/analytics";
import { SlidersHorizontal, ChevronDown, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const filterOptions = {
  budget: ["Under ₹50L", "₹50L - 1Cr", "₹1Cr - 3Cr", "₹3Cr+"],
  acreage: ["< 5 Acres", "5-15 Acres", "15-50 Acres", "50+ Acres"],
  soil: ["Red", "Black Cotton", "Alluvial", "Murrum"],
  water: ["Borewell", "Canal", "River", "Rainfed"],
};

export default function FilterBar() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleFilterClick = (category: string) => {
    setActiveCategory(activeCategory === category ? null : category);
    track(EVENTS.FILTER_APPLIED, { category });
  };

  return (
    <div className="w-full border-b bg-slate-50/50 backdrop-blur-md px-4 md:px-6 py-4 sticky top-16 z-40">
      <div className="max-w-[1600px] mx-auto flex flex-wrap gap-3 items-center">
        {[
          { id: "budget", label: "Budget" },
          { id: "acreage", label: "Acreage" },
          { id: "soil", label: "Soil Type" },
          { id: "water", label: "Water Access" },
        ].map(filter => (
           <Button
            key={filter.id}
            variant="outline"
            className={`h-10 px-5 rounded-full text-xs font-bold border-slate-200 shadow-sm transition-all ${activeCategory === filter.id ? "bg-primary text-white border-primary" : "bg-white text-slate-500 hover:bg-white hover:border-slate-300"}`}
            onClick={() => handleFilterClick(filter.id)}
          >
            {filter.label}
            <ChevronDown className={`ml-2 h-3 w-3 ${activeCategory === filter.id ? "text-white" : "text-slate-300"}`} />
          </Button>
        ))}
        
        <Button
          variant="outline"
          className="h-10 px-5 rounded-full text-xs font-bold text-slate-500 border-slate-200 bg-white hover:bg-white hover:border-slate-300 shadow-sm flex items-center gap-2"
        >
          Verified Only
        </Button>

        <div className="ml-auto flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-lg border border-emerald-100">
             <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
             <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">3 active verified listings</span>
          </div>
          <Button variant="ghost" className="h-10 px-4 text-slate-500 hover:text-slate-900 flex items-center gap-2 text-xs font-bold group">
            <SlidersHorizontal className="h-4 w-4 text-slate-400 group-hover:text-primary transition-colors" /> All Filters
          </Button>
        </div>
      </div>

      {activeCategory && (
        <div className="max-w-[1600px] mx-auto flex gap-2 mt-4 pb-1 overflow-x-auto scrollbar-hide py-2 animate-in slide-in-from-top-2 duration-300">
          {filterOptions[activeCategory as keyof typeof filterOptions]?.map((opt) => (
            <button
              key={opt}
              className="whitespace-nowrap px-5 py-2 text-[10px] font-bold rounded-xl border-2 border-slate-100 bg-white text-slate-400 hover:border-primary/20 hover:text-primary transition-all uppercase tracking-widest shadow-sm"
              onClick={() => track(EVENTS.FILTER_APPLIED, { category: activeCategory, value: opt })}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
