import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const Logout = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // Hapus session user
        sessionStorage.removeItem("user");

        // Tampilkan notifikasi
        toast.success("Berhasil logout!");

        // Kembali ke halaman login
        navigate("/", { replace: true });

    }, [navigate]);

    return null;
};

export default Logout;