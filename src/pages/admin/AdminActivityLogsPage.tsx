import React, { useState, useEffect } from "react";
import {
  Activity,
  Search,
  Filter,
  ShieldAlert,
  User,
  Building2,
  Calendar,
  FileText,
} from "lucide-react";
import { motion } from "framer-motion";
import apiClient from "../../services/api";

const getActionStyles = (action: string) => {
  if (action.includes("ban") || action.includes("delete"))
    return "bg-red-50 text-red-700 border-red-100";
  if (action.includes("suspend") || action.includes("reject"))
    return "bg-amber-50 text-amber-700 border-amber-100";
  if (action.includes("approve") || action.includes("create"))
    return "bg-emerald-50 text-emerald-700 border-emerald-100";
  return "bg-blue-50 text-blue-700 border-blue-100";
};

const getIcon = (type: string) => {
  if (type === "user") return User;
  if (type === "property") return Building2;
  if (type === "appointment") return Calendar;
  if (type === "system") return ShieldAlert;
  return FileText;
};

const AdminActivityLogsPage: React.FC = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    apiClient.get("/admin/activity-logs").then((res) => {
      setLogs(res.data.logs || []);
      setLoading(false);
    });
  }, []);

  const filteredLogs = logs.filter(
    (log) =>
      log.adminEmail?.toLowerCase().includes(search.toLowerCase()) ||
      log.action?.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#1C1B1A]">Audit Trail</h1>
          <p className="text-gray-500 mt-1">
            Immutable ledger of all administrative actions.
          </p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex flex-col h-[calc(100vh-200px)]">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search logs by admin or action..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-[#D4755B]/20 outline-none"
            />
          </div>
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-4 border-[#D4755B] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="space-y-6">
              {filteredLogs.map((log, i) => {
                const Icon = getIcon(log.targetType);
                return (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={log._id}
                    className="flex gap-4 group"
                  >
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-gray-100 border-2 border-white shadow-sm flex items-center justify-center z-10">
                        <Icon className="w-4 h-4 text-gray-500" />
                      </div>
                      {i !== filteredLogs.length - 1 && (
                        <div className="w-px h-full bg-gray-100 -mb-6 mt-2" />
                      )}
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm group-hover:shadow-md transition-shadow group-hover:border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-900">
                              {log.adminEmail}
                            </span>
                            <span className="text-gray-400 text-sm">
                              performed
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded border text-xs font-bold uppercase tracking-wider ${getActionStyles(log.action)}`}
                            >
                              {log.action.replace(/_/g, " ")}
                            </span>
                          </div>
                          <span className="text-xs text-gray-400 font-medium">
                            {new Date(log.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-100">
                          Target:{" "}
                          <span className="font-semibold text-gray-800">
                            {log.targetName || log.targetType}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminActivityLogsPage;
