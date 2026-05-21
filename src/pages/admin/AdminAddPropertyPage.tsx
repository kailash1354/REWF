import React, { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import apiClient from "../../services/api";
import {
  Upload,
  X,
  Home,
  MapPin,
  DollarSign,
  BedDouble,
  Bath,
  Maximize,
} from "lucide-react";
import { AMENITIES_LIST } from "../../constants/amenities";
import { cn } from "../../utils/adminHelpers";

const PROPERTY_TYPES = ["House", "Apartment", "Office", "Villa"];
const AVAILABILITY_TYPES = ["rent", "buy"];

const AdminAddPropertyPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    type: "",
    price: "",
    location: "",
    description: "",
    beds: "",
    baths: "",
    sqft: "",
    phone: "",
    availability: "",
    amenities: [] as string[],
    googleMapLink: "",
    images: [] as File[],
  });
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: any) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleAmenity = (am: string) =>
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(am)
        ? prev.amenities.filter((a) => a !== am)
        : [...prev.amenities, am],
    }));

  const handleImage = (e: any) => {
    const files = Array.from(e.target.files) as File[];
    if (files.length + previewUrls.length > 20) {
      toast.error("Max 20 images");
      return;
    }
    setPreviewUrls((prev) => [
      ...prev,
      ...files.map((f) => URL.createObjectURL(f)),
    ]);
    setFormData((prev) => ({ ...prev, images: [...prev.images, ...files] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([k, v]) => {
        if (k === "amenities")
          (v as string[]).forEach((am, i) =>
            data.append(`amenities[${i}]`, am),
          );
        else if (k === "images")
          (v as File[]).forEach((img, i) => data.append(`image${i + 1}`, img));
        else data.append(k, v as string);
      });
      const res = await apiClient.post("/products/add", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.data.success) {
        toast.success("Property added");
        navigate("/admin/properties");
      } else toast.error(res.data.message);
    } catch {
      toast.error("Error adding property");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <h1 className="text-3xl font-bold text-[#1C1B1A]">Add Property</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-sm border border-[#E6D5C3] space-y-6"
      >
        <div className="grid grid-cols-2 gap-4">
          <input
            className="col-span-2 border p-3 rounded-xl outline-none focus:border-[#D4755B]"
            required
            name="title"
            placeholder="Title"
            onChange={handleInputChange}
          />
          <textarea
            className="col-span-2 border p-3 rounded-xl outline-none focus:border-[#D4755B] resize-none"
            rows={4}
            required
            name="description"
            placeholder="Description"
            onChange={handleInputChange}
          />
          <select
            className="border p-3 rounded-xl outline-none focus:border-[#D4755B]"
            name="type"
            onChange={handleInputChange}
            required
          >
            <option value="">Type</option>
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <select
            className="border p-3 rounded-xl outline-none focus:border-[#D4755B]"
            name="availability"
            onChange={handleInputChange}
            required
          >
            <option value="">Availability</option>
            {AVAILABILITY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <input
            className="border p-3 rounded-xl outline-none focus:border-[#D4755B]"
            type="number"
            required
            name="price"
            placeholder="Price"
            onChange={handleInputChange}
          />
          <input
            className="border p-3 rounded-xl outline-none focus:border-[#D4755B]"
            required
            name="location"
            placeholder="Location"
            onChange={handleInputChange}
          />
          <input
            className="border p-3 rounded-xl outline-none focus:border-[#D4755B]"
            type="number"
            required
            name="beds"
            placeholder="Beds"
            onChange={handleInputChange}
          />
          <input
            className="border p-3 rounded-xl outline-none focus:border-[#D4755B]"
            type="number"
            required
            name="baths"
            placeholder="Baths"
            onChange={handleInputChange}
          />
          <input
            className="border p-3 rounded-xl outline-none focus:border-[#D4755B]"
            type="number"
            required
            name="sqft"
            placeholder="Sqft"
            onChange={handleInputChange}
          />
          <input
            className="border p-3 rounded-xl outline-none focus:border-[#D4755B]"
            type="tel"
            required
            name="phone"
            placeholder="Phone"
            onChange={handleInputChange}
          />
        </div>

        <div>
          <h3 className="font-bold mb-3">Amenities</h3>
          <div className="flex flex-wrap gap-2">
            {AMENITIES_LIST.map((am) => (
              <button
                type="button"
                key={am}
                onClick={() => handleAmenity(am)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm border",
                  formData.amenities.includes(am)
                    ? "bg-[#D4755B] text-white border-[#D4755B]"
                    : "bg-gray-50 text-gray-600 border-gray-200",
                )}
              >
                {am}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-3">Images</h3>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImage}
            className="mb-4 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-[#D4755B] hover:file:bg-orange-100"
          />
          <div className="flex gap-2 flex-wrap">
            {previewUrls.map((url, i) => (
              <img
                key={i}
                src={url}
                className="w-24 h-24 object-cover rounded-xl"
                alt="Preview"
              />
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#1C1B1A] text-white py-4 rounded-xl font-bold hover:bg-[#D4755B] transition-colors"
        >
          {loading ? "Adding..." : "Save Property"}
        </button>
      </form>
    </div>
  );
};

export default AdminAddPropertyPage;
