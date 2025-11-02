import React from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ItineraryFiltersProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  cityFilter: string;
  setCityFilter: (value: string) => void;
  dateRange: { start: string; end: string };
  setDateRange: (range: { start: string; end: string }) => void;
  resetFilters: () => void;
}

export const ItineraryFilters: React.FC<ItineraryFiltersProps> = ({
  searchQuery,
  setSearchQuery,
  priceRange,
  setPriceRange,
  cityFilter,
  setCityFilter,
  dateRange,
  setDateRange,
  resetFilters
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr,150px,180px,240px,auto] items-center">

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by Product Name or City..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary/50 text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Price Range */}
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min Price"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary/50 text-sm"
            value={priceRange[0] || ""}
            onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
          />
        </div>

        {/* City Filter */}
        <div>
          <input
            type="text"
            placeholder="Filter by City"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary/50 text-sm"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
          />
        </div>

        {/* Date Range */}
        <div className="flex items-center gap-2">
          <input
            type="date"
            title="Start Date"
            className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary/50 text-sm"
            value={dateRange.start}
            onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
          />
          <span className="text-gray-500">to</span>
          <input
            type="date"
            title="End Date"
            className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary/50 text-sm"
            value={dateRange.end}
            onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
          />
        </div>

        {/* Clear Filters */}
        <div className="flex items-center ml-auto lg:ml-0">
          <Button
            variant="outline"
            size="default"
            onClick={resetFilters}
            className="flex items-center gap-1 h-10 w-full lg:w-auto text-sm"
          >
            <X className="h-4 w-4" />
            Clear Filters
          </Button>
        </div>
      </div>
    </div>
  );
};
