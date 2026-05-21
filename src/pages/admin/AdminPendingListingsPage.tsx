import React, { useState, useEffect, useCallback } from "react";
import { Check, X, RefreshCw, Search } from "lucide-react";
import { toast } from "sonner";
import apiClient from "../../services/api";
import { formatPrice } from "../../utils/adminHelpers";

const AdminPendingListingsPage: React.FC = () => {
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPending = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiClient.get("/admin/properties/pending");
      setListings(res.data.listings ?? res.data.properties ?? res.data ?? []);
    } catch {
      toast.error("Failed to load pending listings.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPending();
  }, [fetchPending]);

  const handleApprove = async (id: string) => {
    try {
      await apiClient.put(`/admin/properties/${id}/approve`, {});
      setListings((prev) => prev.filter((l) => l._id !== id));
      toast.success("Approved!");
    } catch {
      toast.error("Failed to approve");
    }
  };

  const handleReject = async (id: string) => {
    const reason = prompt("Enter rejection reason:");
    if (!reason) return;
    try {
      await apiClient.put(`/admin/properties/${id}/reject`, { reason });
      setListings((prev) => prev.filter((l) => l._id !== id));
      toast.success("Rejected!");
    } catch {
      toast.error("Failed to reject");
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-[#1C1B1A]">Review Queue</h1>
        <button
          onClick={fetchPending}
          className="flex gap-2 p-2 border rounded-xl bg-white"
        >
          <RefreshCw className="w-5 h-5" /> Refresh
        </button>
      </div>
      {listings.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-2xl border">
          No pending listings.
        </div>
      ) : (
        listings.map((l) => (
          <div
            key={l._id}
            className="bg-white p-5 rounded-2xl border flex flex-col sm:flex-row gap-4"
          >
            <img
              src={l.image?.[0]}
              className="w-full sm:w-48 h-32 object-cover rounded-xl bg-gray-100"
            />
            <div className="flex-1">
              <h3 className="font-bold text-lg">{l.title}</h3>
              <p className="text-gray-500 text-sm">{l.location}</p>
              <p className="text-[#D4755B] font-bold mt-2">
                {formatPrice(l.price)}
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Submitted by: {l.postedBy?.email}
              </p>
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => handleApprove(l._id)}
                  className="flex-1 bg-emerald-600 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  Approve
                </button>
                <button
                  onClick={() => handleReject(l._id)}
                  className="flex-1 bg-red-600 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Reject
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminPendingListingsPage;
