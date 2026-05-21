import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Check, Calendar, User, Target, Info } from "lucide-react";
import { formatDate } from "../../utils/adminHelpers";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  log: any;
}

const ActivityLogDetailModal: React.FC<Props> = ({ isOpen, onClose, log }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !log) return null;

  const handleCopy = async () => {
    if (log.metadata) {
      await navigator.clipboard.writeText(
        JSON.stringify(log.metadata, null, 2),
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const DetailRow = ({ label, value, icon: Icon }: any) => (
    <div className="flex items-start gap-3 py-3 border-b border-[#F5F1E8] last:border-0">
      {Icon && (
        <div className="w-8 h-8 bg-[#F5F1E8] rounded-lg flex items-center justify-center">
          <Icon className="w-4 h-4 text-[#5A5856]" />
        </div>
      )}
      <div>
        <dt className="text-xs font-medium text-[#5A5856] uppercase tracking-wider mb-1">
          {label}
        </dt>
        <dd className="text-sm text-[#1C1B1A] break-words">{value || "N/A"}</dd>
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
        >
          <div className="flex items-center justify-between p-6 border-b border-[#E6E0DA]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#D4755B]/10 rounded-xl flex items-center justify-center">
                <Info className="w-5 h-5 text-[#D4755B]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1C1B1A]">
                  Activity Details
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#F5F1E8] rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto flex-1">
            <span className="inline-flex px-3 py-1.5 rounded-full text-sm font-medium bg-blue-50 text-blue-600 mb-6">
              {log.action.replace(/_/g, " ").toUpperCase()}
            </span>
            <div className="mb-6">
              <DetailRow
                label="Timestamp"
                value={formatDate(log.createdAt)}
                icon={Calendar}
              />
              <DetailRow label="Admin" value={log.adminEmail} icon={User} />
              <DetailRow
                label="Target Type"
                value={log.targetType}
                icon={Target}
              />
              <DetailRow label="Target Name" value={log.targetName} />
              <DetailRow label="IP Address" value={log.ipAddress} />
            </div>
            {log.metadata && (
              <div className="border border-[#E6E0DA] rounded-xl p-4">
                <div className="flex justify-between mb-4">
                  <h4 className="font-bold">Additional Details</h4>
                  <button
                    onClick={handleCopy}
                    className="text-xs border px-3 py-1.5 rounded-lg flex items-center gap-2"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy JSON
                      </>
                    )}
                  </button>
                </div>
                <pre className="text-xs bg-[#F5F1E8] p-4 rounded-xl overflow-x-auto">
                  {JSON.stringify(log.metadata, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ActivityLogDetailModal;
