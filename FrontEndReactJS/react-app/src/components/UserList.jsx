import React, { useEffect, useState } from "react";
import customFetch from "../config/db.js";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import { FaPlus, FaEye, FaEdit, FaTrash } from "react-icons/fa";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [nik, setNik] = useState("");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");
  const [is_active, setIsActive] = useState("");
  const [lastLogin, setLastLogin] = useState("");
  const [createdAt, setCreatedAt] = useState("");
  const [updateAt, setUpdateAt] = useState("");
  const [isUpdate, setIsUpdate] = useState(false);
  const [isFormFilled, setIsFormFilled] = useState(false);
  const [id, setId] = useState("");
  const [search, setSearch] = useState("");
  const [showUsers, setShowUsers] = useState(false);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const displayedUsers = showUsers ? filteredUsers : users;
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const totalPages = Math.max(1, Math.ceil(displayedUsers.length / pageSize));

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const currentUsers = displayedUsers.slice(startIndex, endIndex);

  const checkFormFilled = (value) => {
    setIsFormFilled(value.trim().length > 0);
  };
   
  /*List*/
  const fetchDataUsers = async () => {
    try {
      const response = await customFetch.get("/users/list");

      console.log("STATUS:", response.status);
      console.log("DATA:", response.data);
      console.log("IS ARRAY:", Array.isArray(response.data));

      const data = Array.isArray(response.data)
        ? response.data
        : (response.data.data ?? []);

      setUsers(data);
    } catch (error) {
      console.error("Gagal mengambil user:", error);
      setUsers([]);
    }
  };
  /*Add & Edit*/
  const clearInput = () => {
    setNik("");
    setUsername("");
    setRole("");
    setIsActive("");
  };
  /*Edit*/
  const navigate = useNavigate();
  const handleAdd = () => {
    navigate(`/users/add`);
  };
  const handleDetail = (id) => {
    navigate(`/users/${id}`);
  };
  /*Edit/Add*/
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isUpdate) {
        await customFetch.put(`/users/update/${id}`, {
          nik,
          username,
          role,
          is_active: isActive,
        });

        toast.success("Berhasil update data");
      } else {
        await customFetch.post("/users/add", {
          nik,
          username,
          role,
          is_active: isActive,
        });

        toast.success("Berhasil tambah data");
      }
      clearInput();
      fetchDataUsers();
    } catch (error) {
      console.error("User error:", error.response?.data || error);
      toast.error(error.response?.data?.message || "Gagal menyimpan data");
    }
  };
  /*Delete*/
  const handleDelete = async (paramsId) => {
    try {
      const confirm = window.confirm("Yakin akan menghapus data ini?");
      if (confirm) {
        const response = await customFetch.patch(
          `/users/${paramsId}/deactivate`,
          {},
        );
        toast.success("Data berhasil dihapus");
        fetchDataUsers();
      }
      return;
    } catch (error) {
      console.log(error);
    }
  };
  /*List*/
  const handleFilter = (e) => {
    e.preventDefault();
    const keyword = search.trim().toLowerCase();
    if (keyword === "") {
      toast.warning("Silakan masukkan keyword pencarian.");
      return;
    }
    const filterUsers = users.filter((item) => {
      const cocokNik = String(item.nik ?? "")
        .toLowerCase()
        .includes(keyword);

      const cocokUsername = String(item.username ?? "")
        .toLowerCase()
        .includes(keyword);

      const cocokRole = String(item.role ?? "")
        .toLowerCase()
        .includes(keyword);

      const status = item.is_active ? "active" : "non active";

      const cocokIsActive = status.includes(keyword);

      return cocokNik || cocokUsername || cocokRole || cocokIsActive;
    });
    setFilteredUsers(filterUsers);
    setShowUsers(true);
    setCurrentPage(1);
  };
  useEffect(() => {
    fetchDataUsers();
  }, []);
  useEffect(() => {
    if (search.trim() === "") {
      setShowUsers(false);
      setFilteredUsers([]);
      setCurrentPage(1);
    }
  }, [search]);
  return (
    <div className="w-full px-6 min-h-screen flex flex-col justify-center">
      <h4 className="text-center mt-3 mb-5 text-black text-2xl md:text-2xl lg:text-[32px] leading-none font-bold">
        Daftar User
      </h4>
      <div className="w-full max-w-none overflow-x-auto lg:overflow-x-visible mt-5 px-3 rounded-xl shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 w-full">
          {/* Tombol Tambah 
            <button
              onClick={handleAdd}
              className="bg-blue-500 hover:bg-blue-600/50 flex items-center justify-center gap-2 text-white font-bold h-11 w-full sm:w-25 rounded active:scale-95"
            >
              <FaPlus />
              Tambah
            </button>
          */}
          {/* Pencarian */}
          <div className="w-full sm:w-auto">
          <form onSubmit={handleFilter} className="w-full">
            <div className="flex gap-2 items-center w-full">
              <input
                id="search"
                type="text"
                placeholder="Masukkan NIK, Username, Role atau Status"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-11 w-full sm:w-64 md:w-72 min-w-0 border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-600/50 w-20 sm:w-24 shrink-0 h-11 rounded-md text-sm text-white font-bold cursor-pointer"
              >
                Cari
              </button>
            </div>
          </form>
        </div>
        </div>
        <table className="min-w-max w-full">
          <thead className="bg-blue-500 text-white">
            <tr>
              <td className="px-4 py-3 text-left text-xs font-bold">No</td>
              <td className="px-4 py-3 text-left text-xs font-bold">NIK</td>
              <td className="px-4 py-3 text-left text-xs font-bold">
                Username
              </td>
              <td className="px-4 py-3 text-left text-xs font-bold">Role</td>
              <td className="px-4 py-3 text-left text-xs font-bold">
                Last Login
              </td>
              <td className="px-4 py-3 text-left text-xs font-bold">
                Created At
              </td>
              <td className="px-4 py-3 text-left text-xs font-bold">
                Updated At
              </td>
              <td className="px-4 py-3 text-center text-xs font-bold">
                  Action
              </td>            
            </tr>
          </thead>
          <tbody>
            {currentUsers.map((item, index) => (
              <tr key={item.id}>
                <td className="px-4 py-3 text-center text-xs">
                  {startIndex + index + 1}
                </td>
                <td className="px-4 py-3 text-left text-xs">{item.nik}</td>
                <td className="px-4 py-3 text-left text-xs">{item.username}</td>
                <td className="px-4 py-3 text-center text-xs">{item.role}</td>
                <td className="px-4 py-3 text-left text-xs">
                  {item.last_login ? item.last_login.substring(0, 10) : "N/A"}
                </td>
                <td className="px-4 py-3 text-left text-xs">
                  {item.created_at ? item.created_at.substring(0, 10) : "N/A"}
                </td>
                <td className="px-4 py-3 text-left text-xs">
                  {item.updated_at ? item.updated_at.substring(0, 10) : "N/A"}
                </td>               
                <td className="px-4 py-3 text-center justify-center">
                    <div className="flex gap-x-2 justify-center">
                      <button
                        onClick={() => handleDetail(item.id)}
                        className="bg-blue-500 hover:bg-blue-600/50 py-2 px-2 shadow text-white rounded-lg cursor-pointer"
                        title="Detail"
                      >
                        <FaEye size={12} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="bg-red-500 hover:bg-red-600/50 py-2 px-2 shadow text-white rounded-lg cursor-pointer"
                      >
                        <FaTrash size={12} />
                      </button>
                    </div>
                </td>              
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-end items-center gap-2 mt-4 mb-5">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 text-sm bg-gray-200 rounded disabled:opacity-50"
          >
            Previous
          </button>

          <span className="text-sm px-2">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 text-sm bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
export default UserList;
