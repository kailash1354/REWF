import React, { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  Users,
  Settings,
  Activity,
  Building2,
  Bell,
  ShieldAlert,
  LogOut,
  Search,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import CommandPalette from "./CommandPalette";
import { cn } from "../ui/utils";

const AdminLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const sections = [
    {
      title: "PLATFORM",
      items: [
        { name: "Dashboard", path: "/admin/dashboard", icon: Home },
        { name: "Properties", path: "/admin/properties", icon: Building2 },
        { name: "Users", path: "/admin/users", icon: Users },
      ],
    },
    {
      title: "OPERATIONS",
      items: [
        { name: "Activity Logs", path: "/admin/activity-logs", icon: Activity },
        { name: "Notifications", path: "/admin/notifications", icon: Bell },
      ],
    },
    {
      title: "SYSTEM",
      items: [
        {
          name: "Administrators",
          path: "/admin/administrators",
          icon: ShieldAlert,
        },
        { name: "Settings", path: "/admin/settings", icon: Settings },
      ],
    },
  ];

  return (
    <div className="flex h-screen bg-[#FAF8F4] overflow-hidden font-manrope selection:bg-[#D4755B]/20">
      <CommandPalette />

      {/* Premium Sidebar */}
      <aside
        className={cn(
          "flex flex-col bg-[#1C1B1A] border-r border-white/10 transition-all duration-300 relative z-20",
          isCollapsed ? "w-20" : "w-64",
        )}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-white/10">
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#D4755B] to-[#b05f48] rounded-lg shadow-lg flex items-center justify-center">
                <Home className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-bold tracking-tight text-lg">
                BuildEstate
              </span>
            </div>
          )}
        </div>

        <div className="p-4">
          <button
            onClick={() =>
              document.dispatchEvent(
                new KeyboardEvent("keydown", { key: "k", metaKey: true }),
              )
            }
            className="w-full flex items-center justify-between px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs text-gray-400 transition-all group"
          >
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4" />{" "}
              {!isCollapsed && <span>Search</span>}
            </div>
            {!isCollapsed && (
              <kbd className="hidden sm:inline-block font-mono text-[10px] bg-white/10 px-1.5 py-0.5 rounded border border-white/10 group-hover:bg-white/20 transition-all">
                ⌘K
              </kbd>
            )}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-6 scrollbar-none">
          {sections.map((section) => (
            <div key={section.title}>
              {!isCollapsed && (
                <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 px-2">
                  {section.title}
                </h4>
              )}
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive = location.pathname.startsWith(item.path);
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={cn(
                        "relative flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-all group",
                        isActive
                          ? "text-white"
                          : "text-gray-400 hover:text-white hover:bg-white/5",
                      )}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="sidebar-active"
                          className="absolute inset-0 bg-[#D4755B] rounded-xl -z-10 shadow-[0_0_15px_rgba(212,117,91,0.4)]"
                        />
                      )}
                      <item.icon
                        className={cn(
                          "w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110",
                          !isCollapsed && "mr-3",
                          isActive ? "text-white" : "text-gray-400",
                        )}
                      />
                      {!isCollapsed && <span>{item.name}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={() => navigate("/admin/profile")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-all mb-2 text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center flex-shrink-0">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {user?.name || "Admin"}
                </p>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider">
                  Super Admin
                </p>
              </div>
            )}
          </button>
          <button
            onClick={logout}
            className={cn(
              "w-full flex items-center px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-400/10 transition-all",
              isCollapsed ? "justify-center" : "",
            )}
          >
            <LogOut className={cn("w-5 h-5", !isCollapsed && "mr-3")} />
            {!isCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative z-10">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
