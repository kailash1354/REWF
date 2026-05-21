import React, { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  Check,
  X,
  Link as LinkIcon,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import apiClient from "../../services/api";
import { formatDate } from "../../utils/adminHelpers";

const AdminAppointmentsPage: React.FC = () => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [meetingLink, setMeetingLink] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchAppointments = async () => {
    try {
      const res = await apiClient.get("/appointments/all");
      if (res.data.success)
        setAppointments(res.data.appointments.filter((a: any) => a.propertyId));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleStatus = async (id: string, status: string) => {
    try {
      await apiClient.put("/appointments/status", {
        appointmentId: id,
        status,
      });
      toast.success(`Updated to ${status}`);
      fetchAppointments();
    } catch {
      toast.error("Failed update");
    }
  };

  const handleLink = async (id: string) => {
    if (!meetingLink) return;
    try {
      await apiClient.put("/appointments/update-meeting", {
        appointmentId: id,
        meetingLink,
      });
      toast.success("Link saved");
      setEditingId(null);
      setMeetingLink("");
      fetchAppointments();
    } catch {
      toast.error("Failed");
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <h1 className="text-3xl font-bold text-[#1C1B1A]">Appointments</h1>
      <div className="bg-white rounded-2xl shadow-sm border border-[#E6D5C3] overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[#1C1B1A] text-white">
            <tr>
              <th className="p-4 text-sm">Property</th>
              <th className="p-4 text-sm">Client</th>
              <th className="p-4 text-sm">Date</th>
              <th className="p-4 text-sm">Status</th>
              <th className="p-4 text-sm">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {appointments.map((a) => (
              <tr key={a._id} className="hover:bg-gray-50">
                <td className="p-4">
                  <p className="font-bold text-sm">{a.propertyId.title}</p>
                  <p className="text-xs text-gray-500">
                    {a.propertyId.location}
                  </p>
                </td>
                <td className="p-4">
                  <p className="font-medium text-sm">
                    {a.userId?.name || a.guestInfo?.name || "Guest"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {a.userId?.email || a.guestInfo?.email}
                  </p>
                </td>
                <td className="p-4 text-sm text-gray-700 flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> {formatDate(a.date)}{" "}
                  <Clock className="w-4 h-4 ml-2" /> {a.time}
                </td>
                <td className="p-4 text-sm">
                  <span className="px-2 py-1 bg-gray-100 rounded-full font-semibold">
                    {a.status}
                  </span>
                </td>
                <td className="p-4">
                  {a.status === "pending" && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleStatus(a._id, "confirmed")}
                        className="text-emerald-600 bg-emerald-50 p-2 rounded"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleStatus(a._id, "cancelled")}
                        className="text-red-600 bg-red-50 p-2 rounded"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  {a.status === "confirmed" &&
                    (editingId === a._id ? (
                      <div className="flex items-center gap-1">
                        <input
                          value={meetingLink}
                          onChange={(e) => setMeetingLink(e.target.value)}
                          placeholder="Link..."
                          className="border p-1 text-xs rounded w-32"
                        />
                        <button
                          onClick={() => handleLink(a._id)}
                          className="bg-[#D4755B] text-white p-1 rounded"
                        >
                          <Send className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <a
                          href={a.meetingLink}
                          target="_blank"
                          className="text-xs text-[#D4755B] underline"
                        >
                          Link
                        </a>{" "}
                        <button onClick={() => setEditingId(a._id)}>
                          <LinkIcon className="w-3 h-3 text-gray-400" />
                        </button>
                      </div>
                    ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminAppointmentsPage;
