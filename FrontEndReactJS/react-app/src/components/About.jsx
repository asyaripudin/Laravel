import React from "react";
import "../App.css";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-4 sm:px-6 lg:px-20 py-6 sm:py-10">
      <div className="grid grid-cols-1 gap-6 w-full">
        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h1 className="text-xl font-bold text-gray-800 text-left -mt-2">
            Tentang Developer
          </h1>
          <p className="tentang_kami mt-2.5">
            Selamat datang di Website Portofolio Pengembangan Aplikasi Web.
          </p>
          <p className="tentang_kami">
            Website ini merupakan bagian dari perjalanan pembelajaran dan
            pengembangan kemampuan di bidang teknologi informasi, khususnya Full
            Stack Web Development.
          </p>
          <p className="tentang_kami">
            Aplikasi ini dikembangkan menggunakan React JS sebagai teknologi
            frontend dan Laravel sebagai backend API, dengan dukungan database
            TiDB serta Cloudinary untuk pengelolaan dan penyimpanan foto.
          </p>
          <p className="tentang_kami">
            Melalui proyek ini, saya ingin menunjukkan bagaimana sebuah aplikasi
            web dapat dibangun dengan mengintegrasikan berbagai teknologi modern
            menjadi sebuah sistem yang terstruktur, responsif, dan mudah
            digunakan.
          </p>
          <p className="tentang_kami">
            Saya percaya bahwa proses belajar terbaik adalah melalui praktik
            langsung, membangun aplikasi nyata, menghadapi berbagai tantangan
            teknis, dan terus melakukan perbaikan.
          </p>
        </div>

        <div className="bg-white px-5 py-10 rounded-xl shadow-sm">
          <h1 className="text-xl font-bold text-gray-800 text-left -mt-5">
            Tujuan Pengembangan
          </h1>
          <p className="tentang_kami mt-2.5">
            Website ini dikembangkan sebagai media portofolio untuk
            mendokumentasikan dan memperlihatkan hasil implementasi kemampuan
            dalam membangun aplikasi berbasis web.
          </p>
          <p className="tentang_kami">Beberapa tujuan pengembangan:</p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>
              Mengimplementasikan React JS untuk membangun antarmuka pengguna
              yang interaktif dan responsif.
            </li>
            <li>Mengembangkan REST API menggunakan Laravel 13.</li>
            <li>Mengintegrasikan aplikasi dengan database TiDB.</li>
            <li>Menerapkan autentikasi dan otorisasi menggunakan JWT.</li>
            <li>
              Mengimplementasikan pengelolaan data karyawan melalui fitur CRUD.
            </li>
            <li>
              Mengintegrasikan Cloudinary untuk upload dan pengelolaan foto.
            </li>
            <li>
              Melakukan deployment frontend dan backend menggunakan layanan
              cloud.
            </li>
          </ul>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h1 className="text-xl font-bold text-gray-800 mb-4">
            Teknologi yang Digunakan
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="border rounded-lg p-4 hover:shadow-md transition">
              <h2 className="font-bold text-blue-600 text-lg">React JS</h2>
              <p className="text-gray-600 text-sm mt-2">
                Membangun frontend dan antarmuka pengguna yang interaktif.
              </p>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition">
              <h2 className="font-bold text-red-600 text-lg">Laravel 13</h2>
              <p className="text-gray-600 text-sm mt-2">
                Mengembangkan backend dan REST API.
              </p>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition">
              <h2 className="font-bold text-green-600 text-lg">TiDB</h2>
              <p className="text-gray-600 text-sm mt-2">
                Mengelola dan menyimpan data aplikasi.
              </p>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition">
              <h2 className="font-bold text-purple-600 text-lg">JWT</h2>
              <p className="text-gray-600 text-sm mt-2">
                Mengelola autentikasi dan keamanan akses pengguna.
              </p>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition">
              <h2 className="font-bold text-blue-500 text-lg">Cloudinary</h2>
              <p className="text-gray-600 text-sm mt-2">
                Mengelola penyimpanan dan pengiriman foto secara online.
              </p>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition">
              <h2 className="font-bold text-orange-300 text-lg">
                Cloudflare Pages
              </h2>
              <p className="text-gray-600 text-sm mt-2">
                Melakukan deployment aplikasi frontend.
              </p>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition">
              <h2 className="font-bold text-black text-lg">Vercel</h2>
              <p className="text-gray-600 text-sm mt-2">
                Melakukan deployment backend Laravel.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h1 className="text-xl font-bold text-gray-800 mb-5">
            Fitur Aplikasi
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Feature 1 */}
            <div className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition duration-300">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-lg mb-3">
                01
              </div>
              <h2 className="text-lg font-bold text-gray-800 mb-2">
                Authentication & Authorization
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Sistem login menggunakan JWT untuk memastikan akses aplikasi
                hanya diberikan kepada pengguna yang memiliki hak akses.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition duration-300">
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center font-bold text-lg mb-3">
                02
              </div>
              <h2 className="text-lg font-bold text-gray-800 mb-2">
                Dashboard
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Menyediakan halaman utama untuk menampilkan informasi dan
                navigasi ke berbagai fitur aplikasi.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition duration-300">
              <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center font-bold text-lg mb-3">
                03
              </div>
              <h2 className="text-lg font-bold text-gray-800 mb-2">
                Manajemen Data Karyawan
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Mendukung pengelolaan data karyawan meliputi tambah, tampil,
                edit, dan nonaktifkan data karyawan.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition duration-300">
              <div className="w-10 h-10 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center font-bold text-lg mb-3">
                04
              </div>
              <h2 className="text-lg font-bold text-gray-800 mb-2">
                User Profile
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Menampilkan informasi profil pengguna yang sedang login serta
                fasilitas untuk memperbarui informasi profil.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition duration-300">
              <div className="w-10 h-10 bg-pink-100 text-pink-600 rounded-lg flex items-center justify-center font-bold text-lg mb-3">
                05
              </div>
              <h2 className="text-lg font-bold text-gray-800 mb-2">
                Cloud Image Management
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Mengintegrasikan Cloudinary untuk menyimpan dan menampilkan foto
                karyawan secara online.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition duration-300">
              <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center font-bold text-lg mb-3">
                06
              </div>
              <h2 className="text-lg font-bold text-gray-800 mb-2">
                REST API Integration
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Frontend React JS berkomunikasi dengan backend Laravel melalui
                REST API untuk pengelolaan data aplikasi.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h1 className="text-xl font-bold text-gray-800 mb-5">
            Visi dan Misi
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* VISI */}
            <div className="border border-blue-200 bg-blue-50 rounded-xl p-5 hover:shadow-md transition duration-300">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-xl mb-4">
                V
              </div>

              <h2 className="text-lg font-bold text-blue-700 mb-3">Visi</h2>

              <p className="text-gray-700 text-sm leading-relaxed">
                Terus mengembangkan kemampuan di bidang teknologi informasi dan
                menciptakan solusi aplikasi digital yang bermanfaat, efisien,
                dan mudah digunakan.
              </p>
            </div>

            {/* MISI */}
            <div className="border border-green-200 bg-green-50 rounded-xl p-5 hover:shadow-md transition duration-300">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center font-bold text-xl mb-4">
                M
              </div>

              <h2 className="text-lg font-bold text-green-700 mb-3">Misi</h2>

              <ul className="list-decimal pl-5 space-y-2 text-gray-700 text-sm leading-relaxed">
                <li>
                  Terus mempelajari dan mengimplementasikan teknologi
                  pengembangan aplikasi modern.
                </li>
                <li>
                  Membangun aplikasi berdasarkan kebutuhan dan permasalahan
                  nyata.
                </li>
                <li>
                  Menerapkan praktik pengembangan perangkat lunak yang
                  terstruktur dan mudah dipelihara.
                </li>
                <li>
                  Meningkatkan kemampuan analisis, pemecahan masalah, dan
                  pengembangan sistem.
                </li>
                <li>
                  Menghasilkan karya yang dapat memberikan nilai tambah bagi
                  pengguna maupun organisasi.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
