import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import customFetch from "../config/db.js";
import { toast } from "react-toastify";
import uploadToCloudinary from "../utils/cloudinary";

const UserProfile = () => {
  const { id } = useParams();
  const [userId, setUserId] = useState(null);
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
  const [password, setPassword] = useState("");
  const [photo, setPhoto] = useState(null);
  const [photoUrl, setPhotoUrl] = useState("");
  const [previewPhoto, setPreviewPhoto] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await customFetch.get("/me");

        console.log("USER DETAIL:", response.data);

        const data = response.data.data ?? response.data;

        setUserId(data.id);
        setNik(data.nik ?? "");
        setNama(data.nama ?? "");
        setJenisKelamin(data.jenis_kelamin ?? "");
        setTempatLahir(data.tempat_lahir ?? "");

        setTanggalLahir(
          data.tanggal_lahir ? data.tanggal_lahir.substring(0, 10) : "",
        );

        setStatus(data.status ?? "");
        setAlamat(data.alamat ?? "");
        setEmail(data.email ?? "");
        setNoTelp(data.no_telp ?? "");

        setPassword("");

        // Foto profil
        setPhotoUrl(data.photo ?? "");
        setPreviewPhoto(data.photo ?? "");
      } catch (error) {
        console.error(
          "Gagal mengambil data profile:",
          error.response?.data || error,
        );

        toast.error("Gagal mengambil data user profile");
      }
    };

    fetchUser();
  }, []);
  /*
  useEffect(() => {
    if (!nik) return;

    let cancelled = false;

    const extensions = ["jpg", "jpeg", "png", "gif", "tif"];

    const checkPhoto = async () => {
      for (const ext of extensions) {
        const url = `/photo/${nik}.${ext}`;

        const exists = await new Promise((resolve) => {
          const img = new Image();

          img.onload = () => resolve(true);
          img.onerror = () => resolve(false);
          img.src = url;
        });

        if (exists) {
          if (!cancelled) {
            setPhotoUrl(url);
          }
          return;
        }
      }

      if (!cancelled) {
        setPhotoUrl("");
      }
    };

    checkPhoto();

    return () => {
      cancelled = true;
    };
  }, [nik]);
  */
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

    // Mencegah proses submit berjalan dua kali
    if (isSubmittingRef.current) {
      console.log("Proses submit sedang berjalan, abaikan klik kedua.");
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      if (!userId) {
        toast.error("ID User tidak ditemukan.");
        return;
      }

      let uploadedPhoto = photoUrl;

      // Tahap 1: Upload foto ke Cloudinary
      if (photo instanceof File) {
        console.log("TAHAP 1: Upload ke Cloudinary dimulai");

        toast.info("Sedang mengupload foto...");

        uploadedPhoto = await uploadToCloudinary(photo);

        console.log("TAHAP 1 BERHASIL:", uploadedPhoto);
      }

      // Tahap 2: Kirim URL foto ke Laravel
      const data = {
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

      if (password.trim() !== "") {
        data.password = password;
      }

      console.log("TAHAP 2: Mengirim data ke Laravel");

      const response = await customFetch.put(`/users/${userId}/profile`, data);

      console.log("TAHAP 2 BERHASIL:", response.data);

      if (previewPhoto?.startsWith("blob:")) {
        URL.revokeObjectURL(previewPhoto);
      }

      setPhotoUrl(uploadedPhoto || "");
      setPreviewPhoto(uploadedPhoto || "");
      setPhoto(null);
      setPassword("");

      toast.success("Berhasil update user profile");

      navigate("/profile");
    } catch (error) {
      console.error("PROSES UPDATE PROFILE GAGAL:", error);
      console.error("ERROR RESPONSE:", error.response?.data);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Gagal update user profile",
      );
    } finally {
      // Membuka kembali pengunci setelah proses selesai
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };
  return (
    <div className="border border-gray-200 bg-slate-100 my-5 p-5 w-full max-w-2xl mx-auto rounded-xl shadow">
      <h1 className="text-black font-bold text-3xl text-center mb-6">
        Edit Profile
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
            Password
          </label>
          <input
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            type="text"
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
            disabled={isSubmitting}
            className={`bg-indigo-600 hover:bg-indigo-700 text-white h-12 w-full rounded active:scale-95 transition ${
              isSubmitting ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
             {isSubmitting ? "Updating..." : "Update"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/profile")}
            //onClick={() => navigate(`/karyawans/${id}`)}
            className="bg-gray-500 hover:bg-gray-600 text-white h-12 w-full rounded active:scale-95 transition"
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserProfile;
