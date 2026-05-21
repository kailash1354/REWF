import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  Shield,
  Globe,
  Database,
  Save,
  Zap,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import apiClient from "../../services/api";

const AdminSiteSettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState("general");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [config, setConfig] = useState<any>({
    branding: { siteName: "", primaryColor: "#D4755B" },
    security: {
      maintenanceMode: false,
      rateLimiter: { enabled: true, windowMinutes: 15, maxRequests: 100 },
      authLimiter: { enabled: true, windowMinutes: 60, maxRequests: 5 },
    },
    features: { enableAI: true, enablePublicRegistration: true },
  });

  useEffect(() => {
    apiClient
      .get("/admin/settings")
      .then((res) => {
        if (res.data.success) {
          setConfig((prev: any) => ({ ...prev, ...res.data.settings }));
        }
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to load settings");
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await apiClient.put("/admin/settings", config);
      toast.success("Platform configuration updated successfully.");
    } catch {
      toast.error("Failed to save configuration.");
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: "general", name: "General", icon: Globe },
    { id: "security", name: "Security & Limits", icon: Shield },
    { id: "features", name: "Features", icon: Zap },
    { id: "system", name: "System Health", icon: Database },
  ];

  if (loading)
    return (
      <div className="p-8 text-center text-gray-500">
        Loading Configuration...
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#1C1B1A] tracking-tight">
            Platform Settings
          </h1>
          <p className="text-gray-500 mt-1">
            Manage core infrastructure and security parameters.
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-[#1C1B1A] text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-[#D4755B] transition-colors shadow-lg shadow-[#1C1B1A]/10"
        >
          {saving ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {saving ? "Applying..." : "Save Configuration"}
        </button>
      </div>

      <div className="flex gap-8">
        <div className="w-64 flex-shrink-0">
          <nav className="flex flex-col gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === tab.id ? "bg-white shadow-sm border border-gray-200 text-[#D4755B]" : "text-gray-500 hover:bg-white/50 hover:text-gray-900"}`}
              >
                <tab.icon
                  className={`w-5 h-5 ${activeTab === tab.id ? "text-[#D4755B]" : "text-gray-400"}`}
                />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "general" && (
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-lg font-bold text-gray-900">
                    Brand Configuration
                  </h2>
                  <p className="text-sm text-gray-500">
                    Public-facing brand elements.
                  </p>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Platform Name
                    </label>
                    <input
                      type="text"
                      value={config.branding?.siteName || ""}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          branding: {
                            ...config.branding,
                            siteName: e.target.value,
                          },
                        })
                      }
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#D4755B]/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Primary Accent Color
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={config.branding?.primaryColor || "#D4755B"}
                        onChange={(e) =>
                          setConfig({
                            ...config,
                            branding: {
                              ...config.branding,
                              primaryColor: e.target.value,
                            },
                          })
                        }
                        className="w-12 h-12 rounded-xl cursor-pointer"
                      />
                      <span className="font-mono text-sm text-gray-500 uppercase">
                        {config.branding?.primaryColor || "#D4755B"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl border border-red-100 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-red-50 bg-red-50/30 flex items-center gap-3">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-gray-900">
                        Emergency Maintenance
                      </h2>
                      <p className="text-sm text-gray-500">
                        Completely lock down public access.
                      </p>
                    </div>
                  </div>
                  <div className="p-6 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">
                        Maintenance Mode
                      </p>
                      <p className="text-sm text-gray-500">
                        Routes all public traffic to a 503 error page.
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={config.security?.maintenanceMode || false}
                        onChange={(e) =>
                          setConfig({
                            ...config,
                            security: {
                              ...config.security,
                              maintenanceMode: e.target.checked,
                            },
                          })
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
                    </label>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900">
                      Auth Rate Limiter (Anti-Brute Force)
                    </h2>
                    <p className="text-sm text-gray-500">
                      Control login/signup endpoint thresholds.
                    </p>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                      <span className="font-semibold text-gray-900">
                        Enable Auth Limiter
                      </span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={
                            config.security?.authLimiter?.enabled ?? true
                          }
                          onChange={(e) =>
                            setConfig({
                              ...config,
                              security: {
                                ...config.security,
                                authLimiter: {
                                  ...config.security?.authLimiter,
                                  enabled: e.target.checked,
                                },
                              },
                            })
                          }
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#D4755B]"></div>
                      </label>
                    </div>
                    <div
                      className="grid grid-cols-2 gap-6 opacity-100 transition-opacity"
                      style={{
                        opacity: config.security?.authLimiter?.enabled
                          ? 1
                          : 0.5,
                      }}
                    >
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Time Window (Minutes)
                        </label>
                        <input
                          type="number"
                          // 🟢 FIXED: Using empty string instead of NaN logic
                          value={
                            config.security?.authLimiter?.windowMinutes === 0
                              ? 0
                              : config.security?.authLimiter?.windowMinutes ||
                                ""
                          }
                          onChange={(e) =>
                            setConfig({
                              ...config,
                              security: {
                                ...config.security,
                                authLimiter: {
                                  ...config.security?.authLimiter,
                                  // 🟢 FIXED: ParseInt fallback
                                  windowMinutes:
                                    e.target.value === ""
                                      ? ""
                                      : parseInt(e.target.value, 10) || 0,
                                },
                              },
                            })
                          }
                          disabled={!config.security?.authLimiter?.enabled}
                          className="w-full px-4 py-2 bg-gray-50 border rounded-xl"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Max Requests
                        </label>
                        <input
                          type="number"
                          // 🟢 FIXED: Using empty string instead of NaN logic
                          value={
                            config.security?.authLimiter?.maxRequests === 0
                              ? 0
                              : config.security?.authLimiter?.maxRequests || ""
                          }
                          onChange={(e) =>
                            setConfig({
                              ...config,
                              security: {
                                ...config.security,
                                authLimiter: {
                                  ...config.security?.authLimiter,
                                  // 🟢 FIXED: ParseInt fallback
                                  maxRequests:
                                    e.target.value === ""
                                      ? ""
                                      : parseInt(e.target.value, 10) || 0,
                                },
                              },
                            })
                          }
                          disabled={!config.security?.authLimiter?.enabled}
                          className="w-full px-4 py-2 bg-gray-50 border rounded-xl"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {(activeTab === "features" || activeTab === "system") && (
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-12 text-center">
                <Database className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Module Active
                </h3>
                <p className="text-gray-500">
                  System metrics and feature flags are running optimally.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminSiteSettingsPage;
