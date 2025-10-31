import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Link } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && !isHovered) {
        setShowNav(false);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isHovered]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 text-white bg-black transition-all duration-300 font-[Poppins]">
      {/*  Desktop version */}
      <div
        className="hidden lg:flex justify-between items-center px-10 h-20 border-b border-gray-800"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="w-1/3"></div>

        <div className="w-1/3 flex justify-center">
          <Link to={"/"}>
            <img src="/images/logo.jpg" alt="logo" className="h-20 cursor-pointer transition-transform duration-300 hover:scale-105" />
          </Link>
        </div>

        <div className="w-1/3 flex justify-end">
          <Link to={"/login"}>
            <button className="text-sm uppercase tracking-wide hover:text-gray-300 transition-colors">Login</button>
          </Link>
        </div>
      </div>
      <nav
        className={`hidden lg:flex -z-10 justify-center gap-12 text-sm tracking-wider uppercase border-t border-gray-800 py-3
    absolute left-0 w-full bg-black transition-transform duration-500 ease-in-out ${
      showNav || isHovered ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0 pointer-events-none"
    }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <a href="#prices" className="hover:text-gray-300 transition-colors">
          PRECIOS
        </a>
        <a href="#services" className="hover:text-gray-300 transition-colors">
          SERVICIOS
        </a>
        <a href="#contact" className="hover:text-gray-300 transition-colors">
          CITAS
        </a>
        <a href="#directions" className="hover:text-gray-300 transition-colors">
          UBICACIÓN
        </a>
        <a href="#footer" className="hover:text-gray-300 transition-colors">
          REDES
        </a>
      </nav>

      {/* Mobile version */}
      <div className="flex justify-around items-center px-4 h-full lg:hidden">
        <button onClick={toggleMenu} className="cursor-pointer">
          MENÚ
        </button>
        <Link to={"/"}>
          <img className="h-20 cursor-pointer" src="/images/logo.jpg" alt="logo" />
        </Link>
        <Link to={"/login"}>
          {" "}
          <button className="cursor-pointer">LOGIN</button>
        </Link>
      </div>

      {menuOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={toggleMenu}></div>

          <div className="fixed top-0 left-0 h-1/2 w-64 bg-gray-900 text-white z-50 shadow-lg p-6 flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-semibold">MENÚ</h2>
              <button onClick={toggleMenu}>
                <X size={24} />
              </button>
            </div>
            <nav className="flex flex-col gap-4 text-lg">
              <a href="#prices" className="hover:text-gray-300">
                PRECIOS
              </a>
              <a href="#services" className="hover:text-gray-300">
                SERVICIOS
              </a>
              <a href="#contact" className="hover:text-gray-300">
                CITAS
              </a>
              <a href="#directions" className="hover:text-gray-300">
                UBICACION
              </a>
              <a href="#footer" className="hover:text-gray-300">
                REDES
              </a>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
