import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Users, Clock, Shield, Trash2 } from "lucide-react";

interface Props {
  selectedCount: number;
  onClearSelection: () => void;
  onSuspendAll?: () => void;
  onBanAll?: () => void;
  onDeleteAll?: () => void;
  onBulkApprove?: () => void;
  onBulkReject?: () => void;
  onBulkDelete?: () => void;
  context?: "users" | "properties";
  isVisible?: boolean;
}

const BulkActionBar: React.FC<Props> = ({
  selectedCount,
  onClearSelection,
  onSuspendAll,
  onBanAll,
  onDeleteAll,
  onBulkApprove,
  onBulkReject,
  onBulkDelete,
  context = "users",
  isVisible = false,
}) => {
  if (selectedCount === 0 && !isVisible) return null;

  const actions =
    context === "users"
      ? [
          {
            label: "Suspend All",
            icon: Clock,
            onClick: onSuspendAll,
            style: "bg-amber-600 hover:bg-amber-700",
            show: !!onSuspendAll,
          },
          {
            label: "Ban All",
            icon: Shield,
            onClick: onBanAll,
            style: "bg-red-600 hover:bg-red-700",
            show: !!onBanAll,
          },
        ]
      : [
          {
            label: "Approve All",
            icon: Shield,
            onClick: onBulkApprove,
            style: "bg-emerald-600 hover:bg-emerald-700",
            show: !!onBulkApprove,
          },
          {
            label: "Reject All",
            icon: X,
            onClick: onBulkReject,
            style: "bg-amber-600 hover:bg-amber-700",
            show: !!onBulkReject,
          },
          {
            label: "Delete All",
            icon: Trash2,
            onClick: onBulkDelete,
            style: "bg-red-600 hover:bg-red-700",
            show: !!onBulkDelete,
          },
        ];

  const visibleActions = actions.filter((a) => a.show);

  return (
    <AnimatePresence>
      {selectedCount > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50"
        >
          <div className="bg-white rounded-2xl border border-[#E6E0DA] shadow-2xl p-4 flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#D4755B]/10 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-[#D4755B]" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#1C1B1A]">
                  {selectedCount} {context === "users" ? "user" : "item"}
                  {selectedCount !== 1 ? "s" : ""} selected
                </p>
                <p className="text-xs text-[#5A5856]">Choose an action</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {visibleActions.map((action, i) => (
                <button
                  key={i}
                  onClick={action.onClick}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white transition-all ${action.style}`}
                >
                  <action.icon className="w-4 h-4" /> {action.label}
                </button>
              ))}
              <button
                onClick={onClearSelection}
                className="p-2.5 border border-[#E6E0DA] text-[#5A5856] rounded-xl hover:bg-[#F5F1E8] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BulkActionBar;
