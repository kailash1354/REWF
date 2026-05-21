import React, { useState, useEffect } from "react";
import {
  Trash2,
  Edit3,
  Search,
  Plus,
  Home,
  BedDouble,
  Bath,
  Maximize,
  MapPin,
  Grid3X3,
  List as ListIcon,
  RefreshCw,
  Building2,
} from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import apiClient from "../../services/api";
import { cn, formatPrice } from "../../utils/adminHelpers";

const PROPERTY_TYPES = ["all", "House", "Apartment", "Office", "Villa"];
const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "price-low", label: "Price: Low → High" },
  { value: "price-high", label: "Price: High → Low" },
];

const AdminPropertiesPage: React.FC = () => {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [refreshing, setRefreshing] = useState(false);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get("/products/list");
      if (response.data.success) {
        setProperties(response.data.property);
      }
    } catch (error) {
      toast.error("Failed to fetch properties");
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchProperties();
    setRefreshing(false);
    toast.success("Properties refreshed!");
  };

  const handleRemove = async (id: string, title: string) => {
    if (!window.confirm(`Remove "${title}"? This cannot be undone.`)) return;
    try {
      const response = await apiClient.post("/products/remove", { id });
      if (response.data.success) {
        toast.success("Property removed successfully");
        fetchProperties();
      } else {
        toast.error(response.data.message);
      }
    } catch {
      toast.error("Failed to remove property");
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const filteredProperties = properties
    .filter((p) => {
      const matchesSearch =
        !searchTerm ||
        [p.title, p.location, p.type].some((f) =>
          f?.toLowerCase().includes(searchTerm.toLowerCase()),
        );
      const matchesType =
        filterType === "all" ||
        p.type?.toLowerCase() === filterType.toLowerCase();
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-3 border-[#D4755B] border-t-transparent rounded-full animate-spin" />
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto space-y-6 p-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1C1B1A]">Properties</h1>
          <p className="text-[#5A5856] text-sm">
            <span className="text-[#D4755B] font-bold">
              {filteredProperties.length}
            </span>{" "}
            listings
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 border border-[#E6D5C3] bg-white rounded-xl hover:text-[#D4755B]"
          >
            <RefreshCw
              className={cn("w-4 h-4", refreshing && "animate-spin")}
            />{" "}
            Refresh
          </button>
          <Link
            to="/admin/properties/add"
            className="flex items-center gap-2 px-5 py-2 bg-[#D4755B] text-white rounded-xl hover:bg-[#C05E44] font-semibold"
          >
            <Plus className="w-4 h-4" /> Add Property
          </Link>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-4 border border-[#E6D5C3] shadow-sm flex flex-wrap gap-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#FAF8F4] border border-[#E6D5C3] rounded-xl outline-none focus:border-[#D4755B]"
          />
        </div>
        <div className="flex gap-2 bg-[#FAF8F4] p-1 rounded-xl">
          {PROPERTY_TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm capitalize",
                filterType === t ? "bg-[#1C1B1A] text-white" : "text-[#5A5856]",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        <AnimatePresence>
          {filteredProperties.map((p) => (
            <motion.div
              key={p._id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-2xl border border-[#E6D5C3] overflow-hidden shadow-sm hover:shadow-md transition-all"
            >
              <div className="h-48 bg-gray-100 relative">
                {p.image?.[0] ? (
                  <img
                    src={p.image[0]}
                    className="w-full h-full object-cover"
                    alt="property"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <Building2 className="w-8 h-8 text-gray-400" />
                  </div>
                )}
                <div className="absolute top-2 left-2 flex gap-1">
                  <span className="px-2 py-1 bg-black/80 text-white text-xs rounded-full">
                    {p.type}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg truncate">{p.title}</h3>
                <p className="text-sm text-gray-500 truncate flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3" />
                  {p.location}
                </p>
                <div className="flex gap-3 text-xs text-gray-500 mt-3 mb-4">
                  <span className="flex items-center gap-1">
                    <BedDouble className="w-3 h-3 text-[#D4755B]" />
                    {p.beds}
                  </span>
                  <span className="flex items-center gap-1">
                    <Bath className="w-3 h-3 text-[#D4755B]" />
                    {p.baths}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t pt-3">
                  <span className="font-bold text-[#D4755B]">
                    {formatPrice(p.price)}
                  </span>
                  <div className="flex gap-1">
                    <Link
                      to={`/admin/properties/update/${p._id}`}
                      className="p-2 border border-gray-200 rounded-lg hover:text-[#D4755B]"
                    >
                      <Edit3 className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleRemove(p._id, p.title)}
                      className="p-2 border border-gray-200 rounded-lg text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdminPropertiesPage;
