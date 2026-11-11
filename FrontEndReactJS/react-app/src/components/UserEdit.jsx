import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import customFetch from "../config/db.js";
import { toast } from "react-toastify";

const UserEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nik, setNik] = useState("");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");
  const [isActive, setIsActive] = useState(false);

  // Ambil data user berdasarkan ID
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await customFetch.get(`/users/${id}`);

        console.log("USER DETAIL:", response.data);

        const data = response.data.data ?? response.data;

        setNik(data.nik ?? "");
        setUsername(data.username ?? "");
        setRole(data.role ?? "");
        setIsActive(data.is_active ?? false);
      } catch (error) {
        console.error(
          "Gagal mengambil data user:",
          error.response?.data || error,
        );

        toast.error("Gagal mengambil data user");
      }
    };

    fetchUser();
  }, [id]);

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await customFetch.put(`/users/update/${id}`, {
        nik,
        username,
        role,
        is_active: isActive,
      });

      toast.success("Berhasil update data user");

      navigate(`/users/${id}`);
    } catch (error) {
      console.error("Update user error:", error.response?.data || error);

      toast.error(error.response?.data?.message || "Gagal update data user");
    }
  };

  return (
    <div className="border border-gray-200 bg-slate-100 my-5 p-5 w-full max-w-2xl mx-auto rounded-xl shadow">
      <h1 className="text-black font-bold text-3xl text-center mb-6">
        Edit User
      </h1>

      <form className="flex flex-col gap-4 text-sm" onSubmit={handleSubmit}>
        {/* NIK */}
        <div className="w-full">
          <label className="text-black/70 font-bold" htmlFor="nik">
            NIK
          </label>

          <input
            id="nik"
            value={nik}
            onChange={(e) => setNik(e.target.value)}
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300 bg-gray-100"
            type="text"
            required
            readOnly
          />
        </div>

        {/* Username */}
        <div className="w-full">
          <label className="text-black/70 font-bold" htmlFor="username">
            Username
          </label>

          <input
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            type="text"
            required
          />
        </div>

        {/* Role */}
        <div className="w-full">
          <label className="text-black/70 font-bold">Role</label>
          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
          >
            <option value="">-- Pilih Role --</option>
            <option value="Admin">Admin</option>
            <option value="Staff">Staff</option>
          </select>
        </div>

        {/* Status */}
        <div className="w-full">
          <label className="text-black/70 font-bold">Status</label>

          <div className="flex items-center gap-6 mt-2">
            <label htmlFor="is-active-yes" className="flex items-center gap-2">
              <input
                type="radio"
                id="is-active-yes"
                name="is-active"
                value="true"
                checked={isActive === true}
                onChange={() => setIsActive(true)}
              />
              <span>Active</span>
            </label>

            <label htmlFor="is-active-no" className="flex items-center gap-2">
              <input
                type="radio"
                id="is-active-no"
                name="is-active"
                value="false"
                checked={isActive === false}
                onChange={() => setIsActive(false)}
              />
              <span>Non Active</span>
            </label>
          </div>
        </div>

        {/* Button */}
        <div className="flex gap-3 mt-4 w-full">
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white h-12 w-full rounded active:scale-95 transition"
          >
            Update
          </button>

          <button
            type="button"
            onClick={() => navigate(`/users/${id}`)}
            className="bg-gray-500 hover:bg-gray-600 text-white h-12 w-full rounded active:scale-95 transition"
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserEdit;
