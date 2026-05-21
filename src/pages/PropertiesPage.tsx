import React, { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import FilterSidebar from '../components/properties/FilterSidebar';
import PropertiesHeader from '../components/properties/PropertiesHeader';
import PropertiesGrid from '../components/properties/PropertiesGrid';
import LoadingState from '../components/common/LoadingState';
import { propertiesAPI, userAPI } from '../services/api';
import { useSEO } from '../hooks/useSEO';
import { useAuth } from '../contexts/AuthContext';

export interface Property {
  _id: string;
  title: string;
  location: string;
  price: number;
  image: string[];
  beds: number;
  baths: number;
  sqft: number;
  type: string;
  availability: string;
  description: string;
  amenities: string[];
  phone: string;
}

const PropertiesPage: React.FC = () => {
  const { isAuthenticated } = useAuth();

  useSEO({
    title: 'Properties - Browse Listings',
    description: 'Browse apartments, houses, villas, and more. Filter by location, price, bedrooms, and amenities.',
  });

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [properties, setProperties] = useState<Property[]>([]);
  const [savedPropertyIds, setSavedPropertyIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('featured');
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<{
    location?: string;
    propertyType?: string[];
    availability?: string;
    priceRange?: [number, number];
    bedrooms?: number;
    bathrooms?: number;
    amenities?: string[];
  }>({});

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        setError(null);
        const { data } = await propertiesAPI.getAll();
        if (data.success && data.property) {
          setProperties(data.property);
        } else {
          setProperties([]);
        }
      } catch (fetchError: any) {
        console.error('Failed to fetch properties:', fetchError);
        setError('Failed to load properties. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  useEffect(() => {
    const fetchSavedProperties = async () => {
      if (!isAuthenticated) {
        setSavedPropertyIds([]);
        return;
      }

      try {
        const { data } = await userAPI.getProfileDashboard();
        setSavedPropertyIds((data?.favorites || []).map((property: any) => property._id));
      } catch {
        setSavedPropertyIds([]);
      }
    };

    fetchSavedProperties();
  }, [isAuthenticated]);

  const filteredProperties = useMemo(() => {
    const result = [...properties];

    const withLocation = filters.location
      ? result.filter((property) => property.location.toLowerCase().includes(filters.location!.toLowerCase()))
      : result;

    const withType =
      filters.propertyType && filters.propertyType.length > 0
        ? withLocation.filter((property) =>
            filters.propertyType!.some((type) => type.toLowerCase() === property.type.toLowerCase())
          )
        : withLocation;

    const withAvailability = filters.availability
      ? withType.filter(
          (property) => property.availability.toLowerCase() === filters.availability!.toLowerCase()
        )
      : withType;

    const withPrice = filters.priceRange
      ? withAvailability.filter((property) => {
          const [min, max] = filters.priceRange!;
          const minPrice = min * 1000000;
          const maxPrice = max * 1000000;
          if (property.price < minPrice) return false;
          if (max >= 200) return true;
          return property.price <= maxPrice;
        })
      : withAvailability;

    const withBedrooms =
      filters.bedrooms && filters.bedrooms > 0
        ? withPrice.filter((property) => property.beds >= filters.bedrooms!)
        : withPrice;

    const withBathrooms =
      filters.bathrooms && filters.bathrooms > 0
        ? withBedrooms.filter((property) => property.baths >= filters.bathrooms!)
        : withBedrooms;

    const withAmenities =
      filters.amenities && filters.amenities.length > 0
        ? withBathrooms.filter((property) =>
            filters.amenities!.every((amenity) =>
              property.amenities.some((propertyAmenity) => propertyAmenity.toLowerCase() === amenity.toLowerCase())
            )
          )
        : withBathrooms;

    switch (sortBy) {
      case 'price-low':
        withAmenities.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        withAmenities.sort((a, b) => b.price - a.price);
        break;
      case 'beds':
        withAmenities.sort((a, b) => b.beds - a.beds);
        break;
      case 'newest':
        withAmenities.sort((a, b) => b._id.localeCompare(a._id));
        break;
      default:
        break;
    }

    return withAmenities;
  }, [filters, properties, sortBy]);

  const activeFilterCount = useMemo<number>(() => {
    let count = 0;

    for (const value of Object.values(filters)) {
      if (Array.isArray(value)) {
        if (value.length) count += 1;
        continue;
      }

      if (typeof value === 'object' && value !== null) {
        count += 1;
        continue;
      }

      if (typeof value === 'number') {
        if (value > 0) count += 1;
        continue;
      }

      if (typeof value === 'string') {
        if (value.trim()) count += 1;
      }

    }

    return count;
  }, [filters]);

  const handleToggleSave = async (propertyId: string) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to save properties to your profile.');
      return;
    }

    try {
      const response = await userAPI.toggleFavorite(propertyId);
      setSavedPropertyIds((current) =>
        response.data?.saved
          ? Array.from(new Set([propertyId, ...current]))
          : current.filter((item) => item !== propertyId)
      );
      toast.success(response.data?.message || 'Saved properties updated.');
    } catch (toggleError: any) {
      toast.error(toggleError.response?.data?.message || 'Failed to update saved properties.');
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF8F4]">
      <Navbar />

      <PropertiesHeader
        totalProperties={filteredProperties.length}
        activeFilterCount={activeFilterCount}
        onSortChange={setSortBy}
        onViewChange={setViewMode}
        onOpenFilters={() => setIsFiltersOpen(true)}
      />

      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="grid items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)]">
          <div className="hidden lg:block lg:sticky lg:top-[104px] lg:max-h-[calc(100vh-7.5rem)]">
            <FilterSidebar onFilterChange={setFilters} className="max-h-[calc(100vh-7.5rem)] overflow-hidden" />
          </div>

          <div className="min-w-0 overflow-hidden rounded-[28px] border border-[#E6E0DA] bg-white shadow-[0_30px_60px_-38px_rgba(17,24,39,0.28)]">
            {loading && <LoadingState message="Loading properties..." />}

            {error && !loading && (
              <div className="flex items-center justify-center px-6 py-24">
                <div className="text-center">
                  <span className="material-icons mb-4 text-4xl text-[#D4755B]">error_outline</span>
                  <p className="mb-4 font-manrope text-[#374151]">{error}</p>
                  <button
                    onClick={() => window.location.reload()}
                    className="rounded-xl bg-[#D4755B] px-6 py-3 font-manrope font-bold text-white transition-all hover:bg-[#B86851]"
                    type="button"
                  >
                    Retry
                  </button>
                </div>
              </div>
            )}

            {!loading && !error && filteredProperties.length === 0 && (
              <div className="flex items-center justify-center px-6 py-24">
                <div className="max-w-md text-center">
                  <span className="material-icons mb-4 text-4xl text-[#9CA3AF]">search_off</span>
                  <p className="mb-2 font-fraunces text-3xl text-[#221410]">No properties found</p>
                  <p className="font-manrope text-sm text-[#6B7280]">
                    Your current filters did not match any live listings. Reset or widen your search to explore more inventory.
                  </p>
                </div>
              </div>
            )}

            {!loading && !error && filteredProperties.length > 0 && (
              <PropertiesGrid
                properties={filteredProperties}
                viewMode={viewMode}
                savedPropertyIds={savedPropertyIds}
                onToggleSave={handleToggleSave}
              />
            )}
          </div>
        </div>
      </div>

      {isFiltersOpen && (
        <div className="fixed inset-0 z-[70] bg-[#111827]/45 backdrop-blur-sm lg:hidden">
          <button
            type="button"
            className="absolute inset-0 h-full w-full cursor-default"
            onClick={() => setIsFiltersOpen(false)}
            aria-label="Close filters"
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[88vh] rounded-t-[32px] bg-transparent p-2">
            <FilterSidebar
              onFilterChange={setFilters}
              onClose={() => setIsFiltersOpen(false)}
              showCloseButton
              className="max-h-[calc(88vh-0.5rem)]"
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default PropertiesPage;
