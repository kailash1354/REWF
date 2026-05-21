import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Users, Search, RefreshCw, Eye, Ban, Clock } from "lucide-react";
import { toast } from "sonner";
import apiClient from "../../services/api";
import UserStatusBadge from "../../components/admin/UserStatusBadge";
import SuspendUserModal from "../../components/admin/SuspendUserModal";
import BanUserModal from "../../components/admin/BanUserModal";
import { formatDate } from "../../utils/adminHelpers";

const AdminUsersPage: React.FC = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showSuspend, setShowSuspend] = useState(false);
  const [showBan, setShowBan] = useState(false);

  const fetchUsers = async () => {
    try {
      const res = await apiClient.get("/admin/users");
      if (res.data.success) setUsers(res.data.users);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAction = async (endpoint: string, data: any) => {
    try {
      await apiClient.put(`/admin/users/${selectedUser._id}/${endpoint}`, data);
      toast.success("Action completed");
      setShowSuspend(false);
      setShowBan(false);
      fetchUsers();
    } catch {
      toast.error("Action failed");
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Users</h1>
        <button
          onClick={fetchUsers}
          className="flex gap-2 p-2 border rounded-xl bg-white"
        >
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-[#E6D5C3] overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[#F5F1E8]">
            <tr>
              <th className="p-4">User</th>
              <th className="p-4">Status</th>
              <th className="p-4">Joined</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((u) => (
              <tr key={u._id} className="hover:bg-[#FAF8F4]">
                <td className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{u.name}</p>
                    <p className="text-xs text-gray-500">{u.email}</p>
                  </div>
                </td>
                <td className="p-4">
                  <UserStatusBadge status={u.status} />
                </td>
                <td className="p-4 text-sm text-gray-600">
                  {formatDate(u.createdAt)}
                </td>
                <td className="p-4 flex gap-2">
                  <button
                    onClick={() => navigate(`/admin/users/${u._id}`)}
                    className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  {u.status === "active" && (
                    <>
                      <button
                        onClick={() => {
                          setSelectedUser(u);
                          setShowSuspend(true);
                        }}
                        className="p-2 text-amber-600 bg-amber-50 rounded-lg"
                      >
                        <Clock className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setSelectedUser(u);
                          setShowBan(true);
                        }}
                        className="p-2 text-red-600 bg-red-50 rounded-lg"
                      >
                        <Ban className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <SuspendUserModal
        isOpen={showSuspend}
        onClose={() => setShowSuspend(false)}
        user={selectedUser}
        onConfirm={(d) => handleAction("suspend", d)}
      />
      <BanUserModal
        isOpen={showBan}
        onClose={() => setShowBan(false)}
        user={selectedUser}
        onConfirm={(d) => handleAction("ban", d)}
      />
    </div>
  );
};

export default AdminUsersPage;
