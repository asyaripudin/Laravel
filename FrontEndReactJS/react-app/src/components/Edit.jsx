import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import customFetch from "../Config/db.js";
import { toast } from "react-toastify";

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nik, setNik] = useState("");
  const [nama, setNama] = useState("");
  const [jenis_kelamin, setJenisKelamin] = useState("");
  const [tempat_lahir, setTempatLahir] = useState("");
  const [tanggal_lahir, setTanggalLahir] = useState("");
  const [status, setStatus] = useState("");
  const [alamat, setAlamat] = useState("");
  const [email, setEmail] = useState("");
  const [no_telp, setNoTelp] = useState("");

  // Ambil data karyawan berdasarkan ID
  useEffect(() => {
    const fetchKaryawan = async () => {
      try {
        const response = await customFetch.get(`/karyawans/${id}`);

        console.log("KARYAWAN DETAIL:", response.data);

        const data = response.data.data ?? response.data;

        setNik(data.nik ?? "");
        setNama(data.nama ?? "");
        setJenisKelamin(data.jenis_kelamin ?? "");
        setTempatLahir(data.tempat_lahir ?? "");

        // Format datetime menjadi YYYY-MM-DD
        setTanggalLahir(
          data.tanggal_lahir
            ? data.tanggal_lahir.substring(0, 10)
            : ""
        );

        setStatus(data.status ?? "");
        setAlamat(data.alamat ?? "");
        setEmail(data.email ?? "");
        setNoTelp(data.no_telp ?? "");
      } catch (error) {
        console.error(
          "Gagal mengambil data karyawan:",
          error.response?.data || error
        );

        toast.error("Gagal mengambil data karyawan");
      }
    };

    fetchKaryawan();
  }, [id]);

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await customFetch.put(
        `/karyawans/update/${id}`,
        {
          nik,
          nama,
          jenis_kelamin,
          tempat_lahir,
          tanggal_lahir,
          status,
          alamat,
          email,
          no_telp,
        }
      );

      console.log("UPDATE KARYAWAN:", response.data);

      toast.success("Berhasil update data karyawan");

      // Kembali ke halaman Detail
      navigate(`/karyawans/${id}`);
    } catch (error) {
      console.error(
        "Update karyawan error:",
        error.response?.data || error
      );

      toast.error(
        error.response?.data?.message ||
        "Gagal update data karyawan"
      );
    }
  };

  return (
    <div className="border border-gray-200 bg-slate-100 my-5 p-5 w-full max-w-2xl mx-auto rounded-xl shadow">
      <h1 className="text-black font-bold text-3xl text-center mb-6">
        Edit Karyawan
      </h1>

      <form
        className="flex flex-col gap-4 text-sm"
        onSubmit={handleSubmit}
      >
        {/* NIK */}
        <div className="w-full">
          <label
            className="text-black/70 font-bold"
            htmlFor="nik"
          >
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

        {/* Nama */}
        <div className="w-full">
          <label
            className="text-black/70 font-bold"
            htmlFor="nama"
          >
            Nama
          </label>

          <input
            id="nama"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            type="text"
            required
          />
        </div>

        {/* Jenis Kelamin */}
        <div className="w-full">
          <label
            className="text-black/70 font-bold"
            htmlFor="jenis_kelamin"
          >
            Jenis Kelamin
          </label>

          <select
            id="jenis_kelamin"
            value={jenis_kelamin}
            onChange={(e) => setJenisKelamin(e.target.value)}
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            required
          >
            <option value="">
              -- Pilih Jenis Kelamin --
            </option>
            <option value="L">Laki-laki</option>
            <option value="P">Perempuan</option>
          </select>
        </div>

        {/* Tempat Lahir */}
        <div className="w-full">
          <label
            className="text-black/70 font-bold"
            htmlFor="tempat_lahir"
          >
            Tempat Lahir
          </label>

          <input
            id="tempat_lahir"
            value={tempat_lahir}
            onChange={(e) => setTempatLahir(e.target.value)}
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            type="text"
            required
          />
        </div>

        {/* Tanggal Lahir */}
        <div className="w-full">
          <label
            className="text-black/70 font-bold"
            htmlFor="tanggal_lahir"
          >
            Tanggal Lahir
          </label>

          <input
            id="tanggal_lahir"
            value={tanggal_lahir}
            onChange={(e) => setTanggalLahir(e.target.value)}
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            type="date"
            required
          />
        </div>

        {/* Status */}
        <div className="w-full">
          <label
            className="text-black/70 font-bold"
            htmlFor="status"
          >
            Status
          </label>

          <input
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            type="text"
            required
          />
        </div>

        {/* Alamat */}
        <div className="w-full">
          <label
            className="text-black/70 font-bold"
            htmlFor="alamat"
          >
            Alamat
          </label>

          <textarea
            id="alamat"
            value={alamat}
            onChange={(e) => setAlamat(e.target.value)}
            className="p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            rows="3"
            required
          />
        </div>

        {/* Email */}
        <div className="w-full">
          <label
            className="text-black/70 font-bold"
            htmlFor="email"
          >
            Email
          </label>

          <input
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            type="email"
            required
          />
        </div>

        {/* No Telepon */}
        <div className="w-full">
          <label
            className="text-black/70 font-bold"
            htmlFor="no_telp"
          >
            No. Telepon
          </label>

          <input
            id="no_telp"
            value={no_telp}
            onChange={(e) => setNoTelp(e.target.value)}
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            type="text"
            required
          />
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
            onClick={() => navigate(`/karyawans/${id}`)}
            className="bg-gray-500 hover:bg-gray-600 text-white h-12 w-full rounded active:scale-95 transition"
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  );
};

export default Edit;