import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import customFetch from "../config/db.js";

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [users, setUsers] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUserDetail = async () => {
      try {
        const response = await customFetch.get(`/users/${id}`);

        setUsers(response.data);
      } catch (error) {
        console.error("Gagal mengambil detail user:", error);
      } finally {
        setLoading(false);
      }
    };

    getUserDetail();
  }, [id]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!users) {
    return <div>Data user tidak ditemukan.</div>;
  }

  return (
    <div className="max-w-md mx-auto -mt-3 p-6 bg-white shadow rounded-lg">
      <h1 className="text-3xl text-black font-bold mb-6 text-center">
        User Detail
      </h1>

      <div className="space-y-4">
        <div className="flex items-center">
          <label className="font-semibold w-40">ID</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {users.id}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">NIK</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {users.nik}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">Username</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {users.username}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">Gender</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {users.role}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">Status</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {users.is_active ? "Active" : "Non Active"}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">Last Login</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {users.last_login ? users.last_login.substring(0, 10) : "N/A"}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">Created At</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {users.created_at?.substring(0, 10)}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">Updated At</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {users.updated_at?.substring(0, 10)}
          </p>
        </div>
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={() => navigate("/users-list")}
          className="bg-blue-500 hover:bg-blue-600/50 py-2 px-4 text-white rounded-lg"
        >
          Back
        </button>

        <button
          onClick={() => navigate(`/users/${users.id}/edit`)}
          className="bg-blue-500 hover:bg-blue-600/50 py-2 px-4 text-white rounded-lg"
        >
          Edit
        </button>
      </div>
    </div>
  );
};

export default UserDetail;
