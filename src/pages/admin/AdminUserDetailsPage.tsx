import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Users, Mail, Clock, Ban } from "lucide-react";
import apiClient from "../../services/api";
import UserStatusBadge from "../../components/admin/UserStatusBadge";

const AdminUserDetailsPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    apiClient.get(`/admin/users/${id}`).then((res) => {
      if (res.data.success) setUser(res.data.user);
    });
  }, [id]);

  if (!user) return <div className="p-8">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <button
        onClick={() => navigate("/admin/users")}
        className="flex items-center gap-2 text-sm text-gray-600"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <div className="bg-white rounded-2xl border p-8 shadow-sm flex items-center gap-6">
        <div className="w-20 h-20 bg-orange-100 rounded-full flex justify-center items-center">
          <Users className="w-10 h-10 text-orange-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
          <p className="text-gray-600 flex items-center gap-2 mb-2">
            <Mail className="w-4 h-4" />
            {user.email}
          </p>
          <UserStatusBadge status={user.status} />
        </div>
      </div>
    </div>
  );
};

export default AdminUserDetailsPage;
