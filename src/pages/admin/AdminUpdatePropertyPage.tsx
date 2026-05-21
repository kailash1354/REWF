import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import { useNavigate, useParams } from "react-router-dom";
import apiClient from "../../services/api";
import { AMENITIES_LIST } from "../../constants/amenities";
import { cn } from "../../utils/adminHelpers";

const PROPERTY_TYPES = ["House", "Apartment", "Office", "Villa"];
const AVAILABILITY_TYPES = ["rent", "buy"];

const AdminUpdatePropertyPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<any>({ amenities: [], images: [] });
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get(`/products/single/${id}`).then((res) => {
      const p = res.data.property;
      let ams = p.amenities || [];
      if (
        ams.length === 1 &&
        typeof ams[0] === "string" &&
        ams[0].startsWith("[")
      ) {
        try {
          ams = JSON.parse(ams[0]);
        } catch {}
      }
      setFormData({ ...p, amenities: ams, images: p.image });
      setPreviewUrls(p.image);
      setLoading(false);
    });
  }, [id]);

  const handleInputChange = (e: any) =>
    setFormData((prev: any) => ({ ...prev, [e.target.name]: e.target.value }));
  const handleAmenity = (am: string) =>
    setFormData((prev: any) => ({
      ...prev,
      amenities: prev.amenities.includes(am)
        ? prev.amenities.filter((a: any) => a !== am)
        : [...prev.amenities, am],
    }));
  const handleImage = (e: any) => {
    const files = Array.from(e.target.files) as File[];
    setPreviewUrls(files.map((f) => URL.createObjectURL(f)));
    setFormData((prev: any) => ({ ...prev, images: files }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      data.append("id", id!);
      [
        "title",
        "type",
        "price",
        "location",
        "description",
        "beds",
        "baths",
        "sqft",
        "phone",
        "availability",
        "googleMapLink",
      ].forEach((k) => {
        if (formData[k]) data.append(k, formData[k]);
      });
      formData.amenities.forEach((am: string, i: number) =>
        data.append(`amenities[${i}]`, am),
      );
      formData.images.forEach((img: any, i: number) => {
        if (typeof img !== "string") data.append(`image${i + 1}`, img);
      });

      const res = await apiClient.post("/products/update", data);
      if (res.data.success) {
        toast.success("Updated");
        navigate("/admin/properties");
      } else toast.error(res.data.message);
    } catch {
      toast.error("Error updating");
    }
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <h1 className="text-3xl font-bold text-[#1C1B1A]">Update Property</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-sm border border-[#E6D5C3] space-y-6"
      >
        <div className="grid grid-cols-2 gap-4">
          <input
            className="col-span-2 border p-3 rounded-xl outline-none"
            required
            name="title"
            value={formData.title}
            onChange={handleInputChange}
          />
          <textarea
            className="col-span-2 border p-3 rounded-xl outline-none"
            rows={4}
            required
            name="description"
            value={formData.description}
            onChange={handleInputChange}
          />
          <select
            className="border p-3 rounded-xl outline-none"
            name="type"
            value={formData.type}
            onChange={handleInputChange}
          >
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <select
            className="border p-3 rounded-xl outline-none"
            name="availability"
            value={formData.availability}
            onChange={handleInputChange}
          >
            {AVAILABILITY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <input
            className="border p-3 rounded-xl outline-none"
            type="number"
            required
            name="price"
            value={formData.price}
            onChange={handleInputChange}
          />
          <input
            className="border p-3 rounded-xl outline-none"
            required
            name="location"
            value={formData.location}
            onChange={handleInputChange}
          />
          <input
            className="border p-3 rounded-xl outline-none"
            type="number"
            required
            name="beds"
            value={formData.beds}
            onChange={handleInputChange}
          />
          <input
            className="border p-3 rounded-xl outline-none"
            type="number"
            required
            name="baths"
            value={formData.baths}
            onChange={handleInputChange}
          />
          <input
            className="border p-3 rounded-xl outline-none"
            type="number"
            required
            name="sqft"
            value={formData.sqft}
            onChange={handleInputChange}
          />
          <input
            className="border p-3 rounded-xl outline-none"
            type="tel"
            required
            name="phone"
            value={formData.phone}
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
          <h3 className="font-bold mb-3">Replace Images</h3>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImage}
            className="mb-4 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-[#D4755B]"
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
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default AdminUpdatePropertyPage;
