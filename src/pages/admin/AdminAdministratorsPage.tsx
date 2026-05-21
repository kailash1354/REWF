import React, { useState, useEffect } from "react";
import {
  ShieldAlert,
  Plus,
  Mail,
  ShieldCheck,
  MoreVertical,
} from "lucide-react";
import apiClient from "../../services/api";
import { toast } from "sonner";
import { motion } from "framer-motion";

const AdminAdministratorsPage: React.FC = () => {
  const [admins, setAdmins] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get("/admin/administrators").then((res) => {
      setAdmins(res.data.admins || []);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#1C1B1A]">
            Platform Administrators
          </h1>
          <p className="text-gray-500 mt-1">
            Manage personnel with superuser access.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#1C1B1A] text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-[#D4755B] transition-colors">
          <Plus className="w-4 h-4" /> Invite Admin
        </button>
      </div>

      {loading ? (
        <div className="p-8 text-center text-gray-500">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {admins.map((admin, i) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={admin._id}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#D4755B]/10 to-transparent rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-gray-900 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {admin.email.charAt(0).toUpperCase()}
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-900 rounded-lg hover:bg-gray-50">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
              <h3 className="font-bold text-gray-900 text-lg truncate">
                {admin.email.split("@")[0]}
              </h3>
              <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                <Mail className="w-4 h-4" />{" "}
                <span className="truncate">{admin.email}</span>
              </div>
              <div className="mt-6 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-100">
                  <ShieldCheck className="w-3.5 h-3.5" /> Super Admin
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminAdministratorsPage;
