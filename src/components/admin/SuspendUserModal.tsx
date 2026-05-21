import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, AlertTriangle } from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (data: { days: number; reason: string }) => void;
  user: any;
  isLoading?: boolean;
}

const SuspendUserModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onConfirm,
  user,
  isLoading,
}) => {
  const [days, setDays] = useState(7);
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!days || days < 1 || days > 365)
      newErrors.days = "Days must be between 1 and 365";
    if (!reason.trim()) newErrors.reason = "Suspension reason is required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      onConfirm({ days: Number(days), reason: reason.trim() });
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl w-full max-w-md shadow-2xl"
        >
          <div className="flex items-center justify-between p-6 border-b border-[#E6E0DA]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1C1B1A]">
                  Suspend User
                </h3>
                <p className="text-sm text-[#5A5856]">{user?.name}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#F5F1E8] rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="p-6">
            <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl mb-6">
              <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-amber-800 mb-1">
                  This will temporarily suspend the user's account
                </p>
                <p className="text-xs text-amber-700">
                  Their listings will be hidden and they won't be able to log in
                  during the suspension period.
                </p>
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-[#1C1B1A] mb-2">
                Suspension Duration
              </label>
              <input
                type="number"
                min="1"
                max="365"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full px-4 py-3 border border-[#E6E0DA] rounded-xl outline-none focus:border-[#D4755B] focus:ring-2 focus:ring-[#D4755B]/20"
                placeholder="Days"
              />
              {errors.days && (
                <p className="text-xs text-red-600 mt-1">{errors.days}</p>
              )}
            </div>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-[#1C1B1A] mb-2">
                Reason
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 border border-[#E6E0DA] rounded-xl outline-none focus:border-[#D4755B] focus:ring-2 focus:ring-[#D4755B]/20 resize-none"
                placeholder="Reason..."
              />
              {errors.reason && (
                <p className="text-xs text-red-600 mt-1">{errors.reason}</p>
              )}
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 border border-[#E6E0DA] rounded-xl font-semibold hover:bg-[#F5F1E8]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 px-4 py-3 bg-amber-600 text-white rounded-xl font-semibold hover:bg-amber-700"
              >
                {isLoading ? "Suspending..." : "Suspend User"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SuspendUserModal;
