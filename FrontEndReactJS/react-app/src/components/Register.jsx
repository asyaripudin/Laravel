import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams, Link } from "react-router";
import { toast } from "react-toastify";
import customFetch from "../config/db.js";
import { useLocation } from "react-router";

const uploadToCloudinary = async (file) => {
  try {
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      throw new Error("Cloudinary configuration belum tersedia.");
    }

    const formData = new FormData();

    formData.append("file", file);
    formData.append("upload_preset", uploadPreset);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: formData,
      },
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.error?.message || "Upload foto ke Cloudinary gagal.",
      );
    }

    console.log("Cloudinary upload berhasil:", result);

    return result.secure_url;
  } catch (error) {
    console.error("UPLOAD CLOUDINARY GAGAL:", error);
    throw error;
  }
};

const Register = () => {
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
  const [photo, setPhoto] = useState(null);
  const [photoUrl, setPhotoUrl] = useState("");
  const [previewPhoto, setPreviewPhoto] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);
  const location = useLocation();
  const isAddKaryawan = location.state?.mode === "add-karyawan";
  const isFormFilled = nama.trim().length > 0;

  useEffect(() => {
    const fetchNik = async () => {
      try {
        const response = await customFetch.get("/users/get-nik");

        console.log("Response NIK:", response.data);

        const nikBaru = response.data;

        setNik(String(nikBaru));
      } catch (error) {
        console.error("Gagal mengambil NIK:", error);
        console.error("Detail error:", error.response?.data);

        toast.error(error.response?.data?.message || "Gagal mengambil NIK");
      }
    };

    fetchNik();
  }, []);
  const clearInput = () => {
    setNama("");
    setJenisKelamin("");
    setTempatLahir("");
    setTanggalLahir("");
    setStatus("");
    setAlamat("");
    setEmail("");
    setNoTelp("");
    // setPhoto(null);
    setPhotoUrl("");
    setPreviewPhoto("");
  };
  const handlePhotoChange = (e) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    // Validasi format foto
    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(selectedFile.type)) {
      toast.error("Format foto harus JPG, JPEG, atau PNG.");
      e.target.value = "";
      return;
    }

    // Validasi ukuran maksimal 1 MB
    if (selectedFile.size > 1 * 1024 * 1024) {
      toast.error("Ukuran foto maksimal 1 MB.");
      e.target.value = "";
      return;
    }

    // Hapus preview sebelumnya jika berupa object URL
    if (previewPhoto?.startsWith("blob:")) {
      URL.revokeObjectURL(previewPhoto);
    }

    setPhoto(selectedFile);

    const previewUrl = URL.createObjectURL(selectedFile);
    setPreviewPhoto(previewUrl);
  };

  const handleCancelPhoto = () => {
    if (previewPhoto?.startsWith("blob:")) {
      URL.revokeObjectURL(previewPhoto);
    }

    setPhoto(null);

    // Kembalikan foto profil sebelumnya
    setPreviewPhoto(photoUrl || "");

    const input = document.getElementById("photo");

    if (input) {
      input.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mencegah submit dua kali
    if (isSubmittingRef.current) {
      console.log("Proses submit sedang berjalan.");
      return;
    }

    if (!nik) {
      toast.error("NIK belum berhasil diperoleh.");
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      let uploadedPhoto = photoUrl || "";

      // TAHAP 1: Upload foto ke Cloudinary
      if (photo instanceof File) {
        console.log("TAHAP 1: Upload ke Cloudinary dimulai");

        toast.info("Sedang mengupload foto...");

        uploadedPhoto = await uploadToCloudinary(photo);

        console.log("TAHAP 1 BERHASIL:", uploadedPhoto);
      }

      // TAHAP 2: Data tabel users
      const dataUsers = {
        nik,
        username: nama,
      };

      // TAHAP 3: Data tabel karyawans
      const dataKaryawans = {
        nik,
        nama,
        jenis_kelamin,
        tempat_lahir,
        tanggal_lahir,
        status,
        alamat,
        email,
        no_telp,
        photo: uploadedPhoto,
      };

      console.log("TAHAP 2: Mengirim data users");

      const userResponse = await customFetch.post("/users/add", dataUsers);

      console.log("USER BERHASIL:", userResponse.data);

      console.log("TAHAP 3: Mengirim data karyawans");

      const karyawanResponse = await customFetch.post(
        "/karyawans/add",
        dataKaryawans,
      );

      console.log("KARYAWAN BERHASIL:", karyawanResponse.data);
      if (isAddKaryawan) {
        toast.success("Berhasil Tambah Karyawan");
        navigate("/add");
      } else {
        toast.success("Berhasil Register");
        navigate("/register");
      }
      // Membersihkan preview foto sebelumnya
      if (previewPhoto?.startsWith("blob:")) {
        URL.revokeObjectURL(previewPhoto);
      }

      setPhotoUrl(uploadedPhoto);
      setPreviewPhoto(uploadedPhoto);
      setPhoto(null);
      clearInput();
    } catch (error) {
      console.error("PROSES REGISTER GAGAL:", error);
      console.error("ERROR RESPONSE:", error.response?.data);

      toast.error(
        error.response?.data?.message || error.message || "Gagal register user",
      );
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="border border-gray-200 bg-slate-100 my-5 p-5 w-full max-w-2xl mx-auto rounded-xl shadow">
      <h1 className="text-black font-bold text-3xl text-center mb-6">
        {isAddKaryawan ? "Tambah Karyawan" : "Pendaftaran"}
      </h1>
      <form
        className="flex flex-col gap-4 text-sm"
        encType="multipart/form-data"
        onSubmit={handleSubmit}
      >
        {/* NIK */}
        <div className="w-full">
          <label className="text-black/70 font-bold" htmlFor="nik">
            NIK
          </label>

          <input
            id="nik"
            name="nik"
            value={nik}
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300 bg-gray-100"
            type="text"
            readOnly
          />
        </div>
        {/* Nama */}
        <div className="w-full">
          <label className="text-black/70 font-bold" htmlFor="nama">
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
          <label className="text-black/70 font-bold" htmlFor="jenis_kelamin">
            Jenis Kelamin
          </label>
          <select
            id="jenis_kelamin"
            value={jenis_kelamin}
            onChange={(e) => setJenisKelamin(e.target.value)}
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            required
          >
            <option value="">-- Pilih Jenis Kelamin --</option>
            <option value="L">Laki-laki</option>
            <option value="P">Perempuan</option>
          </select>
        </div>
        {/* Tempat Lahir */}
        <div className="w-full">
          <label className="text-black/70 font-bold" htmlFor="tempat_lahir">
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
          <label className="text-black/70 font-bold" htmlFor="tanggal_lahir">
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
          <label className="text-black/70 font-bold" htmlFor="status">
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
          <label className="text-black/70 font-bold" htmlFor="alamat">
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
          <label className="text-black/70 font-bold" htmlFor="email">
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
          <label className="text-black/70 font-bold" htmlFor="no_telp">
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
        <div className="w-full">
          <label className="text-black/70 font-bold" htmlFor="no_telp">
            Photo
          </label>
          <input
            type="file"
            id="photo"
            accept="image/jpeg,image/png,image/jpg,image/tif,image/gif"
            onChange={handlePhotoChange}
            className="h-12 p-2 mt-2 mb-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
          />
          {previewPhoto && (
            <button
              type="button"
              onClick={handleCancelPhoto}
              className="mt-2 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Batalkan Foto Baru
            </button>
          )}

          {/* Preview foto lama atau foto baru */}
          {(previewPhoto || photoUrl) && (
            <img
              key={previewPhoto || photoUrl}
              src={previewPhoto || photoUrl}
              alt="Foto Profil"
              className="mt-3 w-32 h-32 object-cover rounded-full border"
              onError={(e) => {
                console.error("Foto gagal dimuat:", e.currentTarget.src);
                e.currentTarget.style.display = "none";
              }}
            />
          )}

          {/* Pesan hanya muncul jika foto lama dan foto baru tidak tersedia */}
          {!previewPhoto && !photoUrl && (
            <div className="mt-3 w-32 h-32 rounded-full border flex items-center justify-center text-sm text-gray-500">
              Foto belum tersedia
            </div>
          )}
        </div>
        {/* Button */}
        <div className="flex gap-3 mt-4 w-full">
          <button
            type="submit"
            disabled={!isFormFilled || isSubmitting}
            className={`bg-indigo-600 hover:bg-indigo-700 text-white h-12 w-full rounded-full active:scale-95 transition ${
              !isFormFilled || isSubmitting
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
          >
            {isSubmitting
              ? "Sedang Memproses..."
              : isAddKaryawan
                ? "Tambah"
                : "Daftar"}
          </button>
          <button
            type="button"
            disabled={!isFormFilled || isSubmitting}
            onClick={() => {
              clearInput();
              handleCancelPhoto();
            }}
            className="bg-gray-500 hover:bg-gray-600 text-white h-12 w-full rounded-full active:scale-95 transition"
          >
            Batal
          </button>
        </div>
        {!isAddKaryawan && (
          <div className="flex items-center justify-center">
            <div className="px-6 -mt-1 text-sm text-gray-500">
              Sudah mempunyai akun?{" "}
              <Link to="/" className="text-blue-500 underline">
                Masuk
              </Link>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default Register;
