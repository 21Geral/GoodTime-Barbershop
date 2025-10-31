import { Link, useNavigate } from "react-router";
import { auth } from "../libs/index";
import { signInWithEmailAndPassword } from "firebase/auth";
import { motion } from "framer-motion";

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const { email, password } = Object.fromEntries(formData.entries());

    try {
      const { user } = await signInWithEmailAndPassword(auth, email, password);

      if (user) {
        navigate("/");
      }
    } catch (error) {
      console.error("Error logging in:", error);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#faf7f3] to-[#f2ece5] flex items-center justify-center p-4 font-[poppins]">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-md w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-[#e4d6c1]"
      >
        {/* 🧔‍♂️ Título */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#3b2f2f] mb-2 tracking-wide">Bienvenido</h1>
          <p className="text-[#7b6f62]">Inicia sesión en tu cuenta</p>
        </div>

        {/* 🪒 Formulario */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <label htmlFor="email" className="block text-sm font-medium text-[#4a3f35] mb-2">
              Correo Electrónico
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-3 py-2 border border-[#d6c7b5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#b89b73] focus:border-transparent placeholder:text-[#b0a696]"
              placeholder="Ingresa tu correo"
            />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
            <label htmlFor="password" className="block text-sm font-medium text-[#4a3f35] mb-2">
              Contraseña
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              className="w-full px-3 py-2 border border-[#d6c7b5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#b89b73] focus:border-transparent placeholder:text-[#b0a696]"
              placeholder="••••••••"
            />
          </motion.div>

          <div className="flex items-center justify-end">
            <a href="#" className="text-sm text-[#a2825e] hover:text-[#8c6f4f] transition-colors duration-200"></a>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full bg-[#b89b73] text-white py-2 px-4 rounded-md hover:bg-[#a2825e] focus:outline-none focus:ring-2 focus:ring-[#b89b73] focus:ring-offset-2 transition duration-200 tracking-wide"
          >
            Iniciar Sesión
          </motion.button>
        </form>

        {/* 🔗 Registro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 text-center"
        >
          <p className="text-[#7b6f62]">
            ¿No tienes una cuenta?{" "}
            <Link to="/register" className="text-[#a2825e] hover:text-[#8c6f4f] font-medium transition-colors duration-200">
              Regístrate aquí
            </Link>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
