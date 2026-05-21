import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Home,
  Users,
  Building2,
  Settings,
  FileText,
  Bell,
  LogOut,
  Activity,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const commands = [
    {
      id: "dash",
      name: "Dashboard",
      icon: Home,
      action: () => navigate("/admin/dashboard"),
    },
    {
      id: "props",
      name: "Properties",
      icon: Building2,
      action: () => navigate("/admin/properties"),
    },
    {
      id: "users",
      name: "Manage Users",
      icon: Users,
      action: () => navigate("/admin/users"),
    },
    {
      id: "logs",
      name: "Activity Logs",
      icon: Activity,
      action: () => navigate("/admin/activity-logs"),
    },
    {
      id: "settings",
      name: "Site Settings",
      icon: Settings,
      action: () => navigate("/admin/settings"),
    },
    {
      id: "notif",
      name: "Send Notification",
      icon: Bell,
      action: () => navigate("/admin/notifications"),
    },
    { id: "logout", name: "Log Out", icon: LogOut, action: () => logout() },
  ];

  const filtered = commands.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] sm:pt-[20vh]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden mx-4"
        >
          <div className="flex items-center px-4 py-3 border-b border-gray-100">
            <Search className="w-5 h-5 text-gray-400 mr-3" />
            <input
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Type a command or search..."
              className="flex-1 bg-transparent border-none outline-none text-[#1C1B1A] text-lg font-medium placeholder:text-gray-400"
            />
            <div className="px-2 py-1 bg-gray-100 rounded text-xs font-semibold text-gray-500">
              ESC
            </div>
          </div>
          <div className="max-h-80 overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-gray-500 text-sm font-medium">
                No commands found.
              </div>
            ) : (
              filtered.map((cmd, idx) => (
                <button
                  key={cmd.id}
                  onClick={() => {
                    setIsOpen(false);
                    cmd.action();
                  }}
                  className="w-full flex items-center px-4 py-3 hover:bg-[#FAF8F4] hover:text-[#D4755B] rounded-xl group transition-all text-left"
                >
                  <cmd.icon className="w-5 h-5 text-gray-400 group-hover:text-[#D4755B] mr-3 transition-colors" />
                  <span className="text-[#1C1B1A] font-medium group-hover:text-[#D4755B]">
                    {cmd.name}
                  </span>
                </button>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CommandPalette;
