import React, { useState } from 'react';

interface PropertiesHeaderProps {
  totalProperties: number;
  activeFilterCount?: number;
  onSortChange?: (sort: string) => void;
  onViewChange?: (view: 'grid' | 'list') => void;
  onOpenFilters?: () => void;
}

const PropertiesHeader: React.FC<PropertiesHeaderProps> = ({
  totalProperties,
  activeFilterCount = 0,
  onSortChange,
  onViewChange,
  onOpenFilters,
}) => {
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleSortChange = (value: string) => {
    setSortBy(value);
    onSortChange?.(value);
  };

  const handleViewChange = (mode: 'grid' | 'list') => {
    setViewMode(mode);
    onViewChange?.(mode);
  };

  return (
    <div className="sticky top-16 z-20 border-b border-[#E6E0DA] bg-white/95 backdrop-blur-md sm:top-20">
      <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-space-mono text-xs uppercase tracking-[0.28em] text-[#D4755B]">Property Explorer</p>
              {activeFilterCount > 0 && (
                <span className="inline-flex items-center rounded-full bg-[#FAF5F2] px-3 py-1 font-manrope text-xs font-semibold text-[#D4755B]">
                  {activeFilterCount} active filter{activeFilterCount === 1 ? '' : 's'}
                </span>
              )}
            </div>
            <h1 className="mt-2 font-fraunces text-3xl text-[#221410] sm:text-4xl">All Properties</h1>
            <p className="mt-2 font-manrope text-sm text-[#6B7280] sm:text-base">
              Showing {totalProperties} {totalProperties === 1 ? 'property' : 'properties'} matched to your current filters.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-end">
            <button
              type="button"
              onClick={onOpenFilters}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl border border-[#E6E0DA] bg-white px-4 py-2.5 font-manrope text-sm font-semibold text-[#374151] transition-colors hover:border-[#D4755B] hover:text-[#D4755B] lg:hidden"
            >
              <span className="material-icons text-lg">tune</span>
              Filters
              {activeFilterCount > 0 && (
                <span className="rounded-full bg-[#D4755B] px-2 py-0.5 text-xs text-white">{activeFilterCount}</span>
              )}
            </button>

            <div className="flex items-center gap-2">
              <span className="whitespace-nowrap font-manrope text-sm text-[#6B7280]">Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="min-h-[44px] rounded-2xl border border-[#E6E0DA] bg-white px-4 py-2 pr-10 font-manrope text-sm text-[#221410] focus:border-[#D4755B] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
                <option value="beds">Most Beds</option>
              </select>
            </div>

            <div className="inline-flex items-center gap-1 rounded-2xl bg-[#F8F6F6] p-1">
              <button
                type="button"
                onClick={() => handleViewChange('grid')}
                className={`flex min-h-[42px] items-center justify-center rounded-xl px-3 transition-all ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#D4755B] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#D4755B]'
                }`}
                title="Grid View"
              >
                <span className="material-icons text-xl">grid_view</span>
              </button>
              <button
                type="button"
                onClick={() => handleViewChange('list')}
                className={`flex min-h-[42px] items-center justify-center rounded-xl px-3 transition-all ${
                  viewMode === 'list'
                    ? 'bg-white text-[#D4755B] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#D4755B]'
                }`}
                title="List View"
              >
                <span className="material-icons text-xl">view_list</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertiesHeader;
