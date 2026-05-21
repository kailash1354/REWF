import React, { useEffect, useRef, useState } from 'react';

interface FilterSidebarProps {
  onFilterChange?: (filters: any) => void;
  onClose?: () => void;
  showCloseButton?: boolean;
  className?: string;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  onFilterChange,
  onClose,
  showCloseButton = false,
  className = '',
}) => {
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedPropertyType, setSelectedPropertyType] = useState<string[]>([]);
  const [selectedAvailability, setSelectedAvailability] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [bedrooms, setBedrooms] = useState(0);
  const [bathrooms, setBathrooms] = useState(0);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const isFirstRender = useRef(true);

  const propertyTypes = [
    { id: 'apartment', label: 'Apartment', icon: 'apartment' },
    { id: 'house', label: 'House', icon: 'house' },
    { id: 'villa', label: 'Villa', icon: 'villa' },
    { id: 'office', label: 'Office', icon: 'business' },
  ];

  const availabilityTypes = [
    { id: 'buy', label: 'Buy' },
    { id: 'rent', label: 'Rent' },
  ];

  const amenitiesList = [
    'Parking',
    'Swimming Pool',
    'Gym',
    'Garden',
    'Security',
    'Clubhouse',
    'Power Backup',
    'Lift',
    'Balcony',
    'CCTV Surveillance',
    'Children Play Area',
    'Gated Community',
  ];

  const formatPriceLabel = (value: number): string => {
    if (value >= 200) return '20+ Cr';
    if (value >= 10) return `${(value / 10).toFixed(value % 10 === 0 ? 0 : 1)} Cr`;
    return `${value * 10} L`;
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const filters: any = {};
    if (selectedLocation) filters.location = selectedLocation;
    if (selectedPropertyType.length > 0) filters.propertyType = selectedPropertyType;
    if (selectedAvailability) filters.availability = selectedAvailability;
    if (priceRange[0] > 0 || priceRange[1] < 200) filters.priceRange = priceRange;
    if (bedrooms > 0) filters.bedrooms = bedrooms;
    if (bathrooms > 0) filters.bathrooms = bathrooms;
    if (selectedAmenities.length > 0) filters.amenities = selectedAmenities;

    onFilterChange?.(filters);
  }, [selectedLocation, selectedPropertyType, selectedAvailability, priceRange, bedrooms, bathrooms, selectedAmenities, onFilterChange]);

  const handleReset = () => {
    setSelectedLocation('');
    setSelectedPropertyType([]);
    setSelectedAvailability('');
    setPriceRange([0, 200]);
    setBedrooms(0);
    setBathrooms(0);
    setSelectedAmenities([]);
    onFilterChange?.({});
  };

  const togglePropertyType = (type: string) => {
    setSelectedPropertyType((current) =>
      current.includes(type) ? current.filter((item) => item !== type) : [...current, type]
    );
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((current) =>
      current.includes(amenity) ? current.filter((item) => item !== amenity) : [...current, amenity]
    );
  };

  return (
    <div className={`flex h-full flex-col rounded-[28px] border border-[#E6E0DA] bg-white shadow-[0_20px_40px_-28px_rgba(17,24,39,0.28)] ${className}`}>
      <div className="flex items-center justify-between border-b border-[#F5F1E8] px-5 py-5 sm:px-6">
        <div>
          <h2 className="font-fraunces text-2xl text-[#111827]">Refine Search</h2>
          <p className="mt-1 font-manrope text-sm text-[#6B7280]">Narrow the market with location, price, and lifestyle filters.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="rounded-full px-3 py-2 font-manrope text-sm font-semibold text-[#D4755B] transition-colors hover:bg-[#FAF5F2]"
            type="button"
          >
            Reset
          </button>
          {showCloseButton && (
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E0DA] text-[#374151]"
            >
              <span className="material-icons">close</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 space-y-8 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
        <section className="space-y-4">
          <h3 className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-[#111827]">Location</h3>
          <div className="relative">
            <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] text-lg">location_on</span>
            <input
              type="text"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              placeholder="City, neighborhood, landmark..."
              className="w-full rounded-2xl border border-[#EBE5DE] bg-[#F5F1E8] py-3 pl-10 pr-4 font-manrope text-base text-[#111827] placeholder:text-[#6B7280] focus:border-[#D4755B] focus:outline-none"
            />
          </div>
        </section>

        <section className="space-y-4 border-t border-[#F5F1E8] pt-8">
          <h3 className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-[#111827]">Availability</h3>
          <div className="grid grid-cols-2 gap-3">
            {availabilityTypes.map((avail) => (
              <button
                key={avail.id}
                type="button"
                onClick={() => setSelectedAvailability(selectedAvailability === avail.id ? '' : avail.id)}
                className={`min-h-[48px] rounded-2xl border font-manrope text-sm font-bold transition-all ${
                  selectedAvailability === avail.id
                    ? 'border-[#D4755B] bg-[#D4755B] text-white shadow-md'
                    : 'border-[#E6E0DA] bg-white text-[#6B7280] hover:border-[#D4755B] hover:text-[#D4755B]'
                }`}
              >
                {avail.label}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-4 border-t border-[#F5F1E8] pt-8">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-[#111827]">Price Range</h3>
            <span className="font-space-mono text-sm text-[#D4755B]">
              ₹{formatPriceLabel(priceRange[0])} - {formatPriceLabel(priceRange[1])}
            </span>
          </div>
          <div className="space-y-4 rounded-2xl bg-[#FAF8F4] p-4">
            <div>
              <label className="mb-2 block font-manrope text-xs text-[#9CA3AF]">Minimum</label>
              <input
                type="range"
                min="0"
                max="200"
                step="1"
                value={priceRange[0]}
                onChange={(e) => {
                  const value = parseInt(e.target.value, 10);
                  if (value < priceRange[1]) setPriceRange([value, priceRange[1]]);
                }}
                className="w-full accent-[#D4755B]"
              />
            </div>
            <div>
              <label className="mb-2 block font-manrope text-xs text-[#9CA3AF]">Maximum</label>
              <input
                type="range"
                min="0"
                max="200"
                step="1"
                value={priceRange[1]}
                onChange={(e) => {
                  const value = parseInt(e.target.value, 10);
                  if (value > priceRange[0]) setPriceRange([priceRange[0], value]);
                }}
                className="w-full accent-[#D4755B]"
              />
            </div>
            <div className="flex justify-between font-manrope text-xs text-[#9CA3AF]">
              <span>₹0</span>
              <span>₹20 Cr+</span>
            </div>
          </div>
        </section>

        <section className="space-y-4 border-t border-[#F5F1E8] pt-8">
          <h3 className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-[#111827]">Property Type</h3>
          <div className="grid grid-cols-2 gap-3">
            {propertyTypes.map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => togglePropertyType(type.label)}
                className={`flex min-h-[92px] flex-col items-center justify-center gap-2 rounded-2xl border transition-all ${
                  selectedPropertyType.includes(type.label)
                    ? 'border-[#D4755B] bg-[#D4755B] text-white shadow-md'
                    : 'border-[#E6E0DA] bg-white text-[#6B7280] hover:border-[#D4755B] hover:text-[#D4755B]'
                }`}
              >
                <span className="material-icons text-2xl">{type.icon}</span>
                <span className="font-manrope text-sm font-semibold">{type.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-4 border-t border-[#F5F1E8] pt-8">
          <h3 className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-[#111827]">Bedrooms</h3>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {[0, 1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setBedrooms(num)}
                className={`min-h-[44px] rounded-xl border font-manrope text-sm font-bold transition-all ${
                  bedrooms === num
                    ? 'border-[#D4755B] bg-[#D4755B] text-white'
                    : 'border-[#E6E0DA] bg-white text-[#6B7280] hover:border-[#D4755B]'
                }`}
              >
                {num === 0 ? 'Any' : num === 5 ? '5+' : num}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-4 border-t border-[#F5F1E8] pt-8">
          <h3 className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-[#111827]">Bathrooms</h3>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {[0, 1, 2, 3, 4].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setBathrooms(num)}
                className={`min-h-[44px] rounded-xl border font-manrope text-sm font-bold transition-all ${
                  bathrooms === num
                    ? 'border-[#D4755B] bg-[#D4755B] text-white'
                    : 'border-[#E6E0DA] bg-white text-[#6B7280] hover:border-[#D4755B]'
                }`}
              >
                {num === 0 ? 'Any' : num === 4 ? '4+' : num}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-4 border-t border-[#F5F1E8] pt-8">
          <h3 className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-[#111827]">Amenities</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {amenitiesList.map((amenity) => (
              <label
                key={amenity}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3 transition-all ${
                  selectedAmenities.includes(amenity)
                    ? 'border-[#D4755B] bg-[rgba(212,117,91,0.05)]'
                    : 'border-[#E6E0DA] bg-white hover:border-[#D4755B]'
                }`}
              >
                <div className={`flex h-5 w-5 items-center justify-center rounded border ${
                  selectedAmenities.includes(amenity)
                    ? 'border-[#D4755B] bg-[#D4755B]'
                    : 'border-[#D1D5DB] bg-white'
                }`}>
                  {selectedAmenities.includes(amenity) && (
                    <span className="material-icons text-xs text-white">check</span>
                  )}
                </div>
                <input
                  type="checkbox"
                  className="hidden"
                  checked={selectedAmenities.includes(amenity)}
                  onChange={() => toggleAmenity(amenity)}
                />
                <span className={`font-manrope text-sm ${
                  selectedAmenities.includes(amenity) ? 'font-semibold text-[#D4755B]' : 'text-[#4B5563]'
                }`}>
                  {amenity}
                </span>
              </label>
            ))}
          </div>
        </section>
      </div>

      <div className="border-t border-[#F5F1E8] p-5 sm:p-6">
        <button
          type="button"
          onClick={handleReset}
          className="w-full rounded-2xl border border-[#D4755B] px-4 py-3 font-manrope text-base font-bold text-[#D4755B] transition-all hover:bg-[#D4755B] hover:text-white"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;
