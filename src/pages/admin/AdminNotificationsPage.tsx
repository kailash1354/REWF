import React, { useState, useEffect } from "react";
import { Bell, Send, CheckCircle2, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import apiClient from "../../services/api";
import { toast } from "sonner";

const AdminNotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get("/admin/notifications").then((res) => {
      setNotifications(res.data.notifications || []);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#1C1B1A]">
            Broadcast Center
          </h1>
          <p className="text-gray-500 mt-1">
            Manage global alerts and user campaigns.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#D4755B] text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-[#b05f48] shadow-lg shadow-[#D4755B]/20 transition-all">
          <Send className="w-4 h-4" /> New Broadcast
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Syncing...</div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/80 border-b border-gray-100">
              <tr>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Message
                </th>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Target
                </th>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="py-4 px-6 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {notifications.map((n, i) => (
                <motion.tr
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  key={n._id}
                  className="hover:bg-gray-50/50 transition-colors group"
                >
                  <td className="py-4 px-6">
                    <p className="font-bold text-sm text-gray-900">{n.title}</p>
                    <p className="text-xs text-gray-500 truncate max-w-xs mt-0.5">
                      {n.message}
                    </p>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600 font-medium capitalize">
                    {n.target}
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold ${n.isActive ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-600"}`}
                    >
                      {n.isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      )}{" "}
                      {n.isActive ? "Active" : "Archived"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </motion.tr>
              ))}
              {notifications.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="py-12 text-center text-gray-400 text-sm"
                  >
                    No active broadcasts.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminNotificationsPage;
