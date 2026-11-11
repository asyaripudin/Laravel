import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import customFetch from "../config/db.js";

const AdminView = () => {
  const navigate = useNavigate();

  // STATE
  const [employees, setEmployees] = useState([]);
  const [nik, setNik] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // MENGAMBIL DATA KARYAWAN BERDASARKAN NIK LOGIN
  useEffect(() => {
    const fetchEmployee = async () => {
      const user = JSON.parse(sessionStorage.getItem("user") || "null");

      // VALIDASI LOGIN ADMIN
      if (!user || !user.nik || user.role !== "Admin") {
        toast.warning("Silakan login sebagai Admin!");
        navigate("/login", { replace: true });
        return;
      }

      setNik(user.nik);

      try {
        setIsLoading(true);

        const response = await customFetch.get(`/karyawans/${user.nik}`);

        console.log("Employee Response:", response.data);

        const result = response.data?.data ?? response.data;

        setEmployees(Array.isArray(result) ? result : result ? [result] : []);
      } catch (error) {
        console.error("GET EMPLOYEE ERROR:", error);

        console.log("ERROR MESSAGE:", error.message);
        console.log("ERROR STATUS:", error.response?.status);
        console.log("ERROR DATA:", error.response?.data);
        console.log("REQUEST URL:", error.config?.url);

        toast.error(
          error.response?.data?.message ||
            `Gagal mengambil data karyawan! Status: ${
              error.response?.status || "Network Error"
            }`,
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchEmployee();
  }, [navigate]);
  // MEMBUKA HALAMAN PROFILE
  const openProfile = async () => {
    if (!nik) {
      toast.error("NIK tidak ditemukan!");
      return;
    }

    try {
      const response = await customFetch.post("/encrypt-nik", {
        nik: nik,
      });

      navigate(`/admin/profile/${response.data.encryptedNik}`);
    } catch (error) {
      console.error("Encrypt Error:", error);
      toast.error("Gagal mengenkripsi NIK!");
    }
  };

  // EDIT DATA KARYAWAN
  const editEmployee = async (emp) => {
    try {
      // ENKRIPSI NIK KARYAWAN
      // Sesuaikan endpoint dengan method encryptNik() Angular.
      const response = await customFetch.post("/encrypt-nik", {
        nik: emp.nik,
      });

      console.log("Employee:", emp);
      console.log("Encrypted:", response.data.encryptedNik);

      navigate(`/admin/register/${response.data.encryptedNik}`);
    } catch (error) {
      console.error("Encrypt Error:", error);

      toast.error("Gagal mengenkripsi NIK karyawan!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="bg-white p-5 rounded-xl shadow-sm min-h-[calc(100vh-28px)]">

        <h1 className="text-xl font-bold text-gray-800 text-center">
          Welcome to Admin Page
        </h1>

        {isLoading ? (
          <p className="text-center mt-6">
            Loading data karyawan...
          </p>
        ) : (
          <div className="mt-6">

            {employees.map((emp) => (
              <div
                key={emp.nik}
                className="border rounded-lg p-4 mb-4"
              >
                <p>
                  <strong>NIK :</strong> {emp.nik}
                </p>

                <p>
                  <strong>Nama:</strong> {emp.nama}
                </p>

                <div className="flex gap-3 mt-4">

                 
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>

  );
};

export default AdminView;
