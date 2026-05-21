import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Shield, AlertTriangle } from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (data: { reason: string }) => void;
  user: any;
  isLoading?: boolean;
}

const BanUserModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onConfirm,
  user,
  isLoading,
}) => {
  const [reason, setReason] = useState("");
  const [confirmText, setConfirmText] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim() || confirmText !== "PERMANENTLY BAN") return;
    onConfirm({ reason: reason.trim() });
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
              <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1C1B1A]">Ban User</h3>
                <p className="text-sm text-[#5A5856]">{user?.name}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#F5F1E8] rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="p-6">
            <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mb-6">
              <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-red-800 mb-1">
                  ⚠️ This action is permanent
                </p>
                <p className="text-xs text-red-700">
                  User will lose access to their account, and all listings will
                  be removed.
                </p>
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-[#1C1B1A] mb-2">
                Reason for Ban
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 border border-[#E6E0DA] rounded-xl outline-none focus:border-[#D4755B] focus:ring-2 resize-none"
                placeholder="Explanation..."
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-[#1C1B1A] mb-2">
                Type "PERMANENTLY BAN" to confirm
              </label>
              <input
                type="text"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                className="w-full px-4 py-3 border border-[#E6E0DA] rounded-xl outline-none focus:border-[#D4755B] focus:ring-2"
                required
              />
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
                disabled={isLoading || confirmText !== "PERMANENTLY BAN"}
                className="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 disabled:opacity-50"
              >
                {isLoading ? "Banning..." : "Ban Permanently"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BanUserModal;
