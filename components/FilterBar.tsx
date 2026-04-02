"use client";

import { Button } from "./ui/button";
import { track, EVENTS } from "@/lib/analytics";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { seedProperties } from "@/lib/seedData";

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
    <div className="w-full border-b bg-white/80 backdrop-blur-sm px-4 md:px-6 py-2.5 sticky top-16 z-40">
      <div className="flex flex-wrap gap-2 items-center text-sm">
        <Button
          variant="outline"
          size="sm"
          className={`rounded-full font-medium text-xs gap-1.5 ${activeCategory === "budget" ? "bg-primary text-white border-primary hover:bg-primary/90" : "bg-white text-slate-600"}`}
          onClick={() => handleFilterClick("budget")}
        >
          Budget
        </Button>
        <Button
          variant="outline"
          size="sm"
          className={`rounded-full font-medium text-xs ${activeCategory === "acreage" ? "bg-primary text-white border-primary hover:bg-primary/90" : "bg-white text-slate-600"}`}
          onClick={() => handleFilterClick("acreage")}
        >
          Acreage
        </Button>
        <Button
          variant="outline"
          size="sm"
          className={`rounded-full font-medium text-xs ${activeCategory === "soil" ? "bg-primary text-white border-primary hover:bg-primary/90" : "bg-white text-slate-600"}`}
          onClick={() => handleFilterClick("soil")}
        >
          Soil Type
        </Button>
        <Button
          variant="outline"
          size="sm"
          className={`rounded-full font-medium text-xs ${activeCategory === "water" ? "bg-primary text-white border-primary hover:bg-primary/90" : "bg-white text-slate-600"}`}
          onClick={() => handleFilterClick("water")}
        >
          Water Access
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="rounded-full font-medium text-xs bg-white text-slate-600"
        >
          Verified Only
        </Button>

        <div className="ml-auto flex items-center gap-3">
          <span className="text-slate-500 font-medium text-xs hidden sm:inline">{seedProperties.length} verified listings</span>
          <Button variant="ghost" size="sm" className="text-xs gap-1.5 text-slate-600">
            <SlidersHorizontal className="h-3.5 w-3.5" /> All Filters
          </Button>
        </div>
      </div>

      {/* Expandable Sub-Filter Pills */}
      {activeCategory && (
        <div className="flex gap-1.5 mt-2 pb-1 overflow-x-auto">
          {filterOptions[activeCategory as keyof typeof filterOptions]?.map((opt) => (
            <button
              key={opt}
              className="whitespace-nowrap px-3 py-1 text-xs font-medium rounded-full border border-slate-200 bg-slate-50 hover:bg-primary hover:text-white hover:border-primary transition-all"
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
