import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import customFetch from "../config/db.js";

const Detail = () => {
  const { nik } = useParams();
  const navigate = useNavigate();

  const [karyawans, setKaryawans] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getKaryawanDetail = async () => {
      try {
        setLoading(true);

        const response = await customFetch.get(`/karyawans/${nik}`);

        console.log("STATUS:", response.status);
        console.log("RESPONSE DATA:", response.data);

        // Mengambil data karyawan dari response Laravel
        const result = response.data?.data ?? response.data;

        console.log("KARYAWAN DETAIL:", result);

        setKaryawans(result);

      } catch (error) {
        console.error("GET DETAIL ERROR:", error);
        console.log("ERROR STATUS:", error.response?.status);
        console.log("ERROR MESSAGE:", error.response?.data);
        console.log("REQUEST URL:", error.config?.url);

        setKaryawans(null);

      } finally {
        setLoading(false);
      }
    };

    if (nik) {
      getKaryawanDetail();
    }
  }, [nik]);

  if (loading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  if (!karyawans) {
    return (
      <div className="text-center mt-10 text-red-500">
        Data karyawan tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-5 p-6 bg-white shadow rounded-lg">

      <h1 className="text-3xl text-black font-bold mb-6 text-center">
        Karyawan Detail
      </h1>

      <div className="space-y-4">

        <div className="flex items-center">
          <label className="font-semibold w-40">NIK</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {karyawans.nik}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">Nama</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {karyawans.nama}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">Gender</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {karyawans.jenis_kelamin}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">Tempat Lahir</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {karyawans.tempat_lahir}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">Tanggal Lahir</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {karyawans.tanggal_lahir?.substring(0, 10)}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">Status</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {karyawans.status}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">Alamat</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {karyawans.alamat}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">Email</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {karyawans.email}
          </p>
        </div>

        <div className="flex items-center">
          <label className="font-semibold w-40">Telepon</label>
          <p className="border p-2 rounded bg-gray-100 flex-1">
            {karyawans.no_telp}
          </p>
        </div>

      </div>

      <div className="flex justify-between mt-6">

        <button
          onClick={() => navigate("/karyawans-list")}
          className="bg-blue-500 hover:bg-blue-600 py-2 px-4 text-white rounded-lg"
        >
          Back
        </button>

        <button
          onClick={() => navigate(`/karyawans/${karyawans.nik}/edit`)}
          className="bg-blue-500 hover:bg-blue-600 py-2 px-4 text-white rounded-lg"
        >
          Edit
        </button>

      </div>

    </div>
  );
};

export default Detail;