import { Link, useNavigate } from "react-router";
import { auth, db } from "../libs/index";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function Register() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const { email, password, ...rest } = Object.fromEntries(formData.entries());
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "users", user.uid), {
        ...rest,
        uid: user.uid,
        email,
      });
      if (user) {
        navigate("/login");
      }
    } catch (error) {
      console.error("Error registering user:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#eeebe4] flex items-center justify-center p-4 font-[poppins] mt-8 lg:mt-10">
      <div className="max-w-lg w-full bg-white/80 backdrop-blur-sm rounded-lg shadow-2xl p-8 border border-[#e4d6c1]">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#3b2f2f] mb-2 tracking-wide">Crear Cuenta</h1>
          <p className="text-[#7b6f62]">Completa tus datos para registrarte</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-[#4a3f35] mb-1">
                Nombre
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                required
                className="w-full px-3 py-2 border border-[#d6c7b5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#b89b73] focus:border-transparent placeholder:text-[#b0a696]"
                placeholder="Ingrese sus nombres"
              />
            </div>

            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-[#4a3f35] mb-1">
                Apellido
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                required
                className="w-full px-3 py-2 border border-[#d6c7b5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#b89b73] focus:border-transparent placeholder:text-[#b0a696]"
                placeholder="Ingrese sus apellidos"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#4a3f35] mb-1">
              Correo Electrónico
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-3 py-2 border border-[#d6c7b5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#b89b73] focus:border-transparent placeholder:text-[#b0a696]"
              placeholder="Ingrese su correo"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-[#4a3f35] mb-1">
              Celular
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              maxLength={9}
              pattern="[0-9]{9}"
              inputMode="numeric"
              onInput={(e) => {
                // Permitir solo números
                e.target.value = e.target.value.replace(/\D/g, "");
                // Limitar a 9 dígitos
                if (e.target.value.length > 9) {
                  e.target.value = e.target.value.slice(0, 9);
                }
              }}
              className="w-full px-3 py-2 border border-[#d6c7b5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#b89b73] focus:border-transparent placeholder:text-[#b0a696]"
              placeholder="El número de celular debe tener 9 dígitos numéricos."
              title="Debe contener solo números y tener exactamente 9 dígitos"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-[#4a3f35] mb-1">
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
          </div>

          <button
            type="submit"
            className="w-full bg-[#b89b73] text-white py-2 px-4 rounded-md hover:bg-[#a2825e] focus:outline-none focus:ring-2 focus:ring-[#b89b73] focus:ring-offset-2 transition duration-200 tracking-wide"
          >
            Crear Cuenta
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-[#7b6f62]">
            ¿Tienes una cuenta?
            <Link to="/login" className="text-[#a2825e] hover:text-[#8c6f4f] font-medium transition">
              Inicia sesión aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
