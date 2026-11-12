import React, { useEffect, useState } from "react";
import customFetch from "../config/db.js";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import { FaPlus, FaEye, FaEdit, FaTrash } from "react-icons/fa";

const List = () => {
  const [karyawans, setKaryawans] = useState([]);
  const [nik, setNik] = useState("");
  const [nama, setNama] = useState("");
  const [jenisKelamin, setJenisKelamin] = useState("");
  const [tempatLahir, setTempatLahir] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState("");
  const [status, setStatus] = useState("");
  const [alamat, setAlamat] = useState("");
  const [email, setEmail] = useState("");
  const [telepon, setTelepon] = useState("");
  const [isUpdate, setIsUpdate] = useState(false);
  const [isFormFilled, setIsFormFilled] = useState(false);
  const [id, setId] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [showKaryawans, setShowKaryawans] = useState(false);
  const [filteredKaryawans, setFilteredKaryawans] = useState([]);

  const displayedKaryawans = showKaryawans ? filteredKaryawans : karyawans;
  const totalPages = Math.ceil(displayedKaryawans.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentKaryawans = displayedKaryawans.slice(startIndex, endIndex);
  const getUser = () => {
    try {
      return JSON.parse(sessionStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  };
  const user = getUser();
  /*List*/
  const fetchDataKaryawans = async () => {
    try {
      const response = await customFetch.get("/karyawans/list");
      console.log("STATUS:", response.status);
      console.log("DATA:", response.data);
      console.log("IS ARRAY:", Array.isArray(response.data));
      setKaryawans(response.data.data);
      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };
  /*Add & Edit*/
  const clearInput = () => {
    setNik("");
    setNama("");
    setJenisKelamin("");
    setTempatLahir("");
    setTanggalLahir("");
    setStatus("");
    setAlamat("");
    setEmail("");
    setTelepon("");
    setId("");
    setIsUpdate(false);
    //setIsFormFilled(false);
  };
  /*Add/Edit*/
  const handleInputChange = (setter) => (e) => {
    setter(e.target.value);
    setIsUpdate(false);
    setIsFormFilled(true);
  };
  /*Edit*/
  const navigate = useNavigate();
  const handleAdd = () => {
    navigate("/add", {
      state: { mode: "add-karyawan" },
    });
  };
  const handleDetail = (nik) => {
    navigate(`/karyawans/${nik}`);
  };
  /*Edit/Add*/
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isUpdate) {
        //update
        const response = await customFetch.put(`/karyawans/update/${nik}`, {
          nik: nik,
          nama: nama,
          jenisKelamin: jenisKelamin,
          tempatLahir: tempatLahir,
          tanggalLahir: tanggalLahir,
          status: status,
          alamat: alamat,
          email: email,
          telepon: telepon,
        });
        toast.success("Berhasil update data");
        fetchDataKaryawans();
      } else {
        //tambah
        const response = await customFetch.post("/karyawans/add", {
          nik: nik,
          nama: nama,
          jenisKelamin: jenisKelamin,
          tempatLahir: tempatLahir,
          tanggalLahir: tanggalLahir,
          status: status,
          alamat: alamat,
          email: email,
          telepon: telepon,
        });
        toast.success("Berhasil tambah data");
        clearInput();
        fetchDataKaryawans();
      }
    } catch (error) {
      console.log(error);
    }
  };
  /*Delete*/
  const handleDelete = async (nik) => {
    try {
      const confirm = window.confirm("Yakin akan menonaktifkan user ini?");

      if (confirm) {
        await customFetch.patch(`/users/${nik}/deactivate`);

        toast.success("User berhasil dinonaktifkan");
        fetchDataKaryawans();
      }
    } catch (error) {
      console.error("Gagal menonaktifkan user:", error.response?.data || error);
      toast.error(error.response?.data?.message || "Gagal menonaktifkan user");
    }
  };

  /*Filter*/
  const handleFilter = (e) => {
    e.preventDefault();
    const keyword = search.trim().toLowerCase();
    if (keyword === "") {
      toast.warning("Silakan masukkan keyword pencarian.");
      return;
    }
    const filterKaryawans = karyawans.filter((item) => {
      const cocokNik = item.nik?.toLowerCase().includes(keyword);
      const cocokNama = item.nama?.toLowerCase().includes(keyword);
      const cocokGender = item.jenis_kelamin?.toLowerCase().includes(keyword);
      const cocokStatus = item.status?.toLowerCase().includes(keyword);
      const cocokAlamat = item.alamat?.toLowerCase().includes(keyword);
      return cocokNik || cocokNama || cocokGender || cocokStatus || cocokAlamat;
    });
    setFilteredKaryawans(filterKaryawans);
    setShowKaryawans(true);
    setCurrentPage(1);
  };
  /*List*/
  useEffect(() => {
    fetchDataKaryawans();
    toast.success("Data karyawan berhasil diambil!");
  }, []);
  useEffect(() => {
    if (search.trim() === "") {
      setShowKaryawans(false);
      setFilteredKaryawans([]);
      setCurrentPage(1);
    }
  }, [search]);
  return (
    <div className="w-full px-6 min-h-screen flex flex-col justify-center">
      <h4 className="text-center mt-2 mb-10 text-black text-2xl md:text-2xl lg:text-[32px] leading-none font-bold">
        Daftar Karyawan
      </h4>
      <div className="w-full max-w-none overflow-x-auto lg:overflow-x-visible mt-5 px-3 rounded-xl shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 w-full">
          {/* Tombol Tambah */}
          {user?.role === "Admin" && (
            <button
              onClick={handleAdd}
              className="bg-blue-500 hover:bg-blue-600/50 flex items-center justify-center gap-2 text-white font-bold h-11 w-full sm:w-25 rounded active:scale-95"
            >
              <FaPlus />
              Tambah
            </button>
          )}

          {/* Pencarian */}
          <div className="w-full sm:w-auto">
            <form onSubmit={handleFilter} className="w-full">
              <div className="flex gap-2 items-center w-full">
                <input
                  id="search"
                  type="text"
                  placeholder="Cari NIK, Nama, Alamat, Gender atau Status"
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
              <td className="px-4 py-3 text-left text-xs font-bold">Nama</td>
              <td className="px-4 py-3 text-left text-xs font-bold">Gender</td>
              <td className="px-4 py-3 text-left text-xs font-bold">
                Tempat Lahir
              </td>
              <td className="px-4 py-3 text-left text-xs font-bold">
                Tanggal Lahir
              </td>
              <td className="px-4 py-3 text-left text-xs font-bold">Status</td>
              <td className="px-4 py-3 text-left text-xs font-bold">Alamat</td>
              <td className="px-4 py-3 text-left text-xs font-bold">Email</td>
              <td className="px-4 py-3 text-left text-xs font-bold">Telepon</td>
              {user?.role === "Admin" && (
                <td className="px-4 py-3 text-center text-xs font-bold">
                  Action
                </td>
              )}
            </tr>
          </thead>
          <tbody>
            {currentKaryawans.map((item, index) => (
              <tr key={item.nik}>
                <td className="px-4 py-3 text-center text-xs">
                  {startIndex + index + 1}
                </td>
                <td className="px-4 py-3 text-left text-xs">{item.nik}</td>
                <td className="px-4 py-3 text-left text-xs">{item.nama}</td>
                <td className="px-4 py-3 text-center text-xs">
                  {item.jenis_kelamin}
                </td>
                <td className="px-4 py-3 text-left text-xs">
                  {item.tempat_lahir}
                </td>
                <td className="px-4 py-3 text-left text-xs">
                  {item.tanggal_lahir.substring(0, 10)}
                </td>
                <td className="px-4 py-3 text-left text-xs">{item.status}</td>
                <td className="px-4 py-3 text-left text-xs">{item.alamat}</td>
                <td className="px-4 py-3 text-left text-xs">{item.email}</td>
                <td className="px-4 py-3 text-left text-xs">{item.no_telp}</td>
                {user?.role === "Admin" && (
                  <td className="px-4 py-3 text-center justify-center">
                    <div className="flex gap-x-2 justify-center">
                      <button
                        onClick={() => handleDetail(item.nik)}
                        className="bg-blue-500 hover:bg-blue-600/50 py-2 px-2 shadow text-white rounded-lg cursor-pointer"
                        title="Detail"
                      >
                        <FaEye size={12} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.nik)}
                        className="bg-red-500 hover:bg-red-600/50 py-2 px-2 shadow text-white rounded-lg cursor-pointer"
                      >
                        <FaTrash size={12} />
                      </button>
                    </div>
                  </td>
                )}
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

export default List;
