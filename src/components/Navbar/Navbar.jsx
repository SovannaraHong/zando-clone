// src/components/Navbar.jsx
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/zandoLOGO.png";
import { useEffect, useState } from "react";
import SearchNav from "../search/SearchNav";
import LoginModal from "../login/LoginModal";

const linkNav = [
  { label: "women", path: "women" },
  { label: "men", path: "men" },
  { label: "boys", path: "boy" },
  { label: "girls", path: "girl" },
];

const Navbar = ({ onClose }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenLogin, SetIsOpenLogin] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const current = location.pathname.split("/")[1];
    const match = linkNav.find((i) => i.path === current);
    document.title = match ? `Zando | ${match.label}` : "Zando";
  }, [location.pathname]);

  return (
    <nav className="fixed top-0 left-0 font-Poppine right-0 z-50 text-[18px] bg-white shadow-lg px-5 md:px-10 xl:px-[100px] h-[60px] flex items-center justify-between">
      {/* Left: Navigation links & hamburger */}
      <div className="flex items-center gap-5">
        <button
          className="block lg:hidden text-xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className="fa-solid fa-bars"></i>
        </button>

        <div className="hidden lg:flex gap-6 uppercase font-medium">
          {linkNav.map((link) => (
            <Link key={link.label} to={link.path}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Center: Logo */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <Link to="/">
          <img src={logo} className="w-[130px] md:w-[150px]" alt="Zando Logo" />
        </Link>
      </div>

      {/* Right: Icons + Login/Register */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search"
            className="hidden md:hidden lg:block border border-gray-300 px-2 py-1 rounded-md text-sm"
            onClick={() => setIsOpen(!isOpen)}
          />
        </div>
        {isOpen && <SearchNav close={() => setIsOpen(false)} />}
        <ul className="flex gap-4 items-center">
          <li>
            <i className="fa-solid fa-bell"></i>
          </li>
          <li>
            <i className="fa-regular fa-heart"></i>
          </li>
          <li>
            <i className="fa-solid fa-bag-shopping"></i>
          </li>
          <li
            onClick={() => {
              SetIsOpenLogin(!isOpenLogin);
            }}
            className="hidden sm:block cursor-pointer"
          >
            Login
          </li>
          <li className="hidden sm:block cursor-pointer">Register</li>
        </ul>
        {isOpenLogin && <LoginModal onClose={() => SetIsOpenLogin(false)} />}
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-[60px] left-0 w-full bg-white border-t shadow-md flex flex-col gap-3 p-4 lg:hidden z-40">
          {linkNav.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="text-lg font-semibold uppercase"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
