import { Link, useLocation } from "react-router-dom";

export default function HeaderLogin() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";
  const linkText = isLoginPage ? "CREAR CUENTA" : "LOGIN";
  const linkTo = isLoginPage ? "/register" : "/login";

  return (
    <header
      className="
        fixed top-0 left-0 right-0 w-screen  /* <== ESTA ES LA CLAVE */
        z-50 bg-black text-white h-20 
        flex items-center justify-between 
        px-4 md:px-10 font-[Poppins]
      "
    >
      <div className="flex-1 flex justify-start">
        <Link to="/" className="hover:text-gray-300 transition">
          INICIO
        </Link>
      </div>

      <div className="flex-1 flex justify-center">
        <Link to="/">
          <img src="/images/logo.jpg" alt="logo" className="h-16 sm:h-20 object-contain cursor-pointer" />
        </Link>
      </div>

      <div className="flex-1 flex justify-end">
        <Link to={linkTo} className="hover:text-gray-300 transition">
          {linkText}
        </Link>
      </div>
    </header>
  );
}
