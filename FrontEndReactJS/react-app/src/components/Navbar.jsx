import { useState } from "react";
import { Link } from "react-router";
import { GiHamburgerMenu } from "react-icons/gi";
import { SlClose } from "react-icons/sl";
//import { useNavigate } from "react-router";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const user = JSON.parse(sessionStorage.getItem("user") || "null");
  const homePath = user?.role === "Staff" ? "/staff" : "/admin";
  //const navigate = useNavigate();
  return (
    <nav className="sticky top-0 z-50 flex items-center w-full bg-blue-300 px-4 md:px-8 lg:px-12 h-14">
      {/* LOGO + TITLE */}
      <div className="hidden md:flex items-center gap-2 shrink-0">
        <a href="#" aria-label="ReactApp Logo">
          <img
            src="/Logo/logo.png"
            alt="logo"
            className="logo object-contain"
          />
        </a>
        <h2 className="text-lg font-bold">React App</h2>
      </div>
      {/* DESKTOP + MOBILE MENU */}
      <div
        className={`
      flex-1
      hidden md:flex
      items-center justify-center gap-6
      max-md:flex
      max-md:fixed
      max-md:top-0
      max-md:right-0
      max-md:h-full
      max-md:w-full
      max-md:bg-white
      max-md:flex-col
      max-md:justify-center
      max-md:gap-6
      max-md:shadow-lg
      max-md:transition-transform
      max-md:duration-300
      ${menuOpen ? "max-md:translate-x-0" : "max-md:translate-x-full"}
    `}
      >
        {/* CLOSE BUTTON */}
        <button
          type="button"
          aria-label="close menu"
          className="absolute top-5 right-5 text-2xl md:hidden"
          onClick={() => setMenuOpen(false)}
        >
          <SlClose />
        </button>
        {/* MENU */}
        <Link
          className="text-sm text-neutral-800 whitespace-nowrap"
          to={homePath}
          onClick={() => setMenuOpen(false)}
        >
          Beranda
        </Link>
        <Link
          className="text-sm text-neutral-800 whitespace-nowrap"
          to="/about"
          onClick={() => setMenuOpen(false)}
        >
          Tentang Kami
        </Link>
        <Link
          className="text-sm text-neutral-800 whitespace-nowrap"
          to="/karyawans-list"
          onClick={() => setMenuOpen(false)}
        >
          Data Karyawan
        </Link>
        {user?.role === "Admin" && (
          <Link
            className="text-sm text-neutral-800 whitespace-nowrap"
            to="/users-list"
            onClick={() => setMenuOpen(false)}
          >
            Data User
          </Link>
        )}
        <Link
          className="text-sm text-neutral-800 whitespace-nowrap"
          to="/profile"
          onClick={() => setMenuOpen(false)}
        >
          User Profile
        </Link>
        {/* MOBILE LOGIN */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="md:hidden text-black text-sm"
        >
          Masuk
        </Link>
        {/* MOBILE REGISTER */}
        <Link
          to="/register"
          onClick={() => setMenuOpen(false)}
          className="md:hidden text-black text-sm"
        >
          Daftar
        </Link>
      </div>
      {/* DESKTOP LOGIN & REGISTER */}
      <div className="hidden md:flex items-center gap-3 ml-8 shrink-0">
        <Link to="/logout" className="text-black text-sm cursor-pointer">
          Keluar
        </Link>

        {/*
        <Link to="/register" className="text-black text-sm cursor-pointer">
          Daftar
        </Link>
        */}
      </div>
      {/* MOBILE BURGER */}
      <button
        type="button"
        aria-label="menu burger"
        className="size-6 md:hidden ml-auto"
        onClick={() => setMenuOpen(true)}
      >
        <GiHamburgerMenu />
      </button>
    </nav>
  );
};

export default Navbar;
