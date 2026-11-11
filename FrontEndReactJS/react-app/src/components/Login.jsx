import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { FaLock, FaIdCard } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { toast } from "react-toastify";
import customFetch from "../config/db.js";

function Login() {
  const navigate = useNavigate();

  // STATE
  const [nik, setNik] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // PROSES LOGIN
  const login = async (e) => {
    e.preventDefault();

    // VALIDASI NIK
    if (!nik.trim()) {
      toast.warning("NIK wajib diisi!");
      return;
    }

    if (!/^\d{10}$/.test(nik.trim())) {
      toast.error("NIK harus terdiri dari 10 digit angka!");
      return;
    }

    // VALIDASI PASSWORD
    if (!password) {
      toast.warning("Password wajib diisi!");
      return;
    }

    if (password.length < 6) {
      toast.error("Password minimal 6 karakter!");
      return;
    }

    let loadingToast;

    try {
      setIsLoading(true);

      loadingToast = toast.loading("Sedang memproses login...");

      // REQUEST LOGIN KE API LARAVEL
      const response = await customFetch.post("/login", {
        nik: nik.trim(),
        password: password,
      });

      console.log("STATUS:", response.status);
      console.log("LOGIN RESPONSE:", response.data);

      toast.dismiss(loadingToast);
      // AMBIL DATA USER
      const user = response.data.user;

      const role = user?.role;
      const userNik = user?.nik;
      const username = user?.username;

      if (!user || !role || !userNik) {
        toast.error("Data user tidak ditemukan!");
        return;
      }

      // SIMPAN DATA USER KE SESSION STORAGE
      sessionStorage.setItem(
        "user",
        JSON.stringify({
          nik: userNik,
          role: role,
          username: username,
        }),
      );
      // REDIRECT BERDASARKAN ROLE
      if (role === "Admin") {
        toast.success(`Login berhasil! Selamat datang ${username}!`);
        navigate("/admin");
      } else if (role === "Staff") {
        toast.success(`Login berhasil! Selamat datang ${username}!`);
        navigate("/staff");
      } else {
        sessionStorage.removeItem("user");
        toast.error("Role tidak dikenali!");
      }
    } catch (error) {
      console.error("LOGIN ERROR:", error);

      if (loadingToast) {
        toast.dismiss(loadingToast);
      }

      toast.error(error.response?.data?.message || "NIK atau Password salah!");
    } finally {
      if (loadingToast) {
        toast.dismiss(loadingToast);
      }
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={login}
        className="bg-white text-gray-500 max-w-85 w-full mx-4 md:p-6 p-4 py-8 text-left text-sm rounded-xl shadow-[0px_0px_10px_0px] shadow-black/10"
      >
        {/* LOGO */}
        <div className="flex justify-center mb-4">
          <img
            src="/Logo/logo.png"
            alt="Logo Sentrait"
            className="w-32 h-32 object-contain"
          />
        </div>

        {/* NIK */}
        <div className="flex items-center my-2 border bg-indigo-500/5 border-gray-500/10 rounded-full gap-4 pl-3">
          <FaIdCard />

          <input
            className="w-full outline-none py-2.5 rounded-full bg-transparent"
            type="text"
            placeholder="NIK"
            value={nik}
            onChange={(e) => setNik(e.target.value)}
            maxLength={10}
            inputMode="numeric"
            required
          />
        </div>

        {/* PASSWORD */}
        <div className="flex items-center my-2 border bg-indigo-500/5 border-gray-500/10 rounded-full gap-4 pl-3 pr-3">
          <FaLock />

          <input
            className="w-full outline-none bg-transparent py-2.5 rounded-full"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* SHOW / HIDE PASSWORD */}
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-gray-500 hover:text-indigo-500 cursor-pointer"
            aria-label={
              showPassword ? "Sembunyikan password" : "Tampilkan password"
            }
          >
            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button>
        </div>

        {/* BUTTON LOGIN */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mb-3 bg-indigo-500 hover:bg-indigo-600/90 transition py-2.5 rounded-full text-white font-medium disabled:opacity-50"
        >
          {isLoading ? "Memproses..." : "Masuk"}
        </button>

        {/* REGISTER */}
        <div className="flex items-center justify-center">
          <div className="px-6 -mt-3 text-sm text-gray-500">
            Tidak mempunyai akun?{" "}
            <Link to="/register" className="text-blue-500 underline">
              Daftar
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Login;
