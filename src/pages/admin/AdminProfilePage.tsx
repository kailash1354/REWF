import React, { useState } from "react";
import { User, Shield, Save, Key, MonitorSmartphone } from "lucide-react";
import { toast } from "sonner";
import apiClient from "../../services/api";
import { useAuth } from "../../contexts/AuthContext";
import { motion } from "framer-motion";

const AdminProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const updatePassword = async () => {
    if (password.length < 8)
      return toast.error("Minimum 8 characters required");
    setSaving(true);
    try {
      await apiClient.put(`/admin/administrators/${user?._id}`, { password });
      toast.success("Security credentials updated");
      setPassword("");
    } catch {
      toast.error("Update failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-[#1C1B1A] mb-8">
        Security & Identity
      </h1>

      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm flex items-start gap-6"
        >
          <div className="w-20 h-20 bg-gradient-to-tr from-[#1C1B1A] to-gray-700 rounded-2xl shadow-xl flex items-center justify-center text-white text-3xl font-bold">
            {user?.name?.charAt(0) || "A"}
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {user?.name || "Administrator"}
            </h2>
            <p className="text-gray-500 font-medium">{user?.email}</p>
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg text-xs font-bold uppercase tracking-wider">
              <Shield className="w-4 h-4" /> System Authority
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden"
        >
          <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex items-center gap-3">
            <div className="p-2 bg-white rounded-xl shadow-sm border border-gray-100">
              <Key className="w-5 h-5 text-[#D4755B]" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Cryptographic Keys</h3>
              <p className="text-xs text-gray-500">
                Update your access password.
              </p>
            </div>
          </div>
          <div className="p-6">
            <div className="flex gap-4 max-w-md">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new highly secure password"
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#D4755B]/20 outline-none"
              />
              <button
                onClick={updatePassword}
                disabled={saving}
                className="px-6 py-3 bg-[#1C1B1A] text-white rounded-xl font-bold hover:bg-[#D4755B] transition-colors whitespace-nowrap"
              >
                {saving ? "Encrypting..." : "Update"}
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden"
        >
          <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex items-center gap-3">
            <div className="p-2 bg-white rounded-xl shadow-sm border border-gray-100">
              <MonitorSmartphone className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Active Sessions</h3>
              <p className="text-xs text-gray-500">
                Devices currently authenticated.
              </p>
            </div>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-between p-4 border border-emerald-100 bg-emerald-50/30 rounded-2xl">
              <div className="flex items-center gap-4">
                <MonitorSmartphone className="w-6 h-6 text-gray-600" />
                <div>
                  <p className="font-bold text-gray-900 text-sm">
                    Mac OS • Chrome
                  </p>
                  <p className="text-xs text-gray-500">
                    IP: 192.168.1.1 (Current Session)
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-1 rounded">
                ACTIVE
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminProfilePage;
