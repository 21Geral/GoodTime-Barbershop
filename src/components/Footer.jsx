import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#1a1a1a] text-gray-300 font-['Poppins'] pt-20 pb-10 px-6 md:px-12">
      {/* Contenedor principal */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 border-b border-gray-700 pb-10 text-center md:text-left">
        {/* 🧔 LOGO / DESCRIPCIÓN */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col items-center md:items-start"
        >
          <img className="h-40 w-auto mb-4 rounded-full object-cover" src="images/logo.jpg" alt="logo" />
          <p className="text-gray-400 leading-relaxed max-w-xs mx-auto md:mx-0">Estilo y elegancia en cada corte.</p>
        </motion.div>

        {/* 📍 CONTACTO */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h4 className="text-xl font-semibold text-[#a6754f] mb-4">Contacto</h4>
          <ul className="space-y-3 text-gray-400">
            <li className="flex justify-center md:justify-start items-start gap-3">
              <MapPin className="text-[#a6754f]" size={20} />
              <span>Av. Buenos Aires 1187, Puente Piedra, Lima - Perú</span>
            </li>
            <li className="flex justify-center md:justify-start items-start gap-3">
              <MapPin className="text-[#a6754f]" size={20} />
              <span>Av. Sucre 310, Puente Piedra, Lima - Perú</span>
            </li>
            <li className="flex justify-center md:justify-start items-center gap-3">
              <Phone className="text-[#a6754f]" size={20} />
              <span>+51 987 654 321</span>
            </li>
            <li className="flex justify-center md:justify-start items-center gap-3">
              <Mail className="text-[#a6754f]" size={20} />
              <span>goodtime@gmail.com</span>
            </li>
          </ul>
        </motion.div>

        {/* 🕐 HORARIOS */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h4 className="text-xl font-semibold text-[#a6754f] mb-4">Horarios</h4>
          <ul className="space-y-2 text-gray-400">
            <li className="flex justify-center md:justify-start items-center gap-3">
              <Clock className="text-[#a6754f]" size={20} />
              <span>Lunes a Sábado: 9:00 AM - 8:00 PM</span>
            </li>
            <li className="flex justify-center md:justify-start items-center gap-3">
              <Clock className="text-[#a6754f]" size={20} />
              <span>Domingos: 10:00 AM - 5:00 PM</span>
            </li>
            <li className="flex justify-center md:justify-start items-center gap-3">
              <Clock className="text-[#a6754f]" size={20} />
              <span>Feriados: Reservar cita</span>
            </li>
          </ul>
        </motion.div>

        {/* 🌐 REDES SOCIALES */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col items-center md:items-start"
        >
          <h4 className="text-xl font-semibold text-[#a6754f] mb-4">Síguenos</h4>
          <div className="flex justify-center md:justify-start gap-4">
            <a
              href="https://www.instagram.com/barberia.good_time/"
              target="_blank"
              className="p-3 border border-[#a6754f] rounded-full hover:bg-[#a6754f] hover:text-white transition-all duration-300"
            >
              <Instagram size={22} />
            </a>
            <a
              href="https://web.facebook.com/Yasushibarbero?locale=es_LA"
              target="_blank"
              className="p-3 border border-[#a6754f] rounded-full hover:bg-[#a6754f] hover:text-white transition-all duration-300"
            >
              <Facebook size={22} />
            </a>
            <a
              href="https://www.tiktok.com/@barberia_goodtime2002"
              target="_blank"
              className="p-3 border border-[#a6754f] rounded-full hover:bg-[#a6754f] transition-all duration-300"
            >
              {" "}
              <svg
                fill="#000000"
                viewBox="0 0 32 32"
                version="1.1"
                target="_blank"
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 invert-[0.7] hover:invert-0 transition"
              >
                {" "}
                <title>tiktok</title>{" "}
                <path d="M16.656 1.029c1.637-0.025 3.262-0.012 4.886-0.025 0.054 2.031 0.878 3.859 2.189 5.213l-0.002-0.002c1.411 1.271 3.247 2.095 5.271 2.235l0.028 0.002v5.036c-1.912-0.048-3.71-0.489-5.331-1.247l0.082 0.034c-0.784-0.377-1.447-0.764-2.077-1.196l0.052 0.034c-0.012 3.649 0.012 7.298-0.025 10.934-0.103 1.853-0.719 3.543-1.707 4.954l0.020-0.031c-1.652 2.366-4.328 3.919-7.371 4.011l-0.014 0c-0.123 0.006-0.268 0.009-0.414 0.009-1.73 0-3.347-0.482-4.725-1.319l0.040 0.023c-2.508-1.509-4.238-4.091-4.558-7.094l-0.004-0.041c-0.025-0.625-0.037-1.25-0.012-1.862 0.49-4.779 4.494-8.476 9.361-8.476 0.547 0 1.083 0.047 1.604 0.136l-0.056-0.008c0.025 1.849-0.050 3.699-0.050 5.548-0.423-0.153-0.911-0.242-1.42-0.242-1.868 0-3.457 1.194-4.045 2.861l-0.009 0.030c-0.133 0.427-0.21 0.918-0.21 1.426 0 0.206 0.013 0.41 0.037 0.61l-0.002-0.024c0.332 2.046 2.086 3.59 4.201 3.59 0.061 0 0.121-0.001 0.181-0.004l-0.009 0c1.463-0.044 2.733-0.831 3.451-1.994l0.010-0.018c0.267-0.372 0.45-0.822 0.511-1.311l0.001-0.014c0.125-2.237 0.075-4.461 0.087-6.698 0.012-5.036-0.012-10.060 0.025-15.083z"></path>{" "}
              </svg>{" "}
            </a>
          </div>
        </motion.div>
      </div>

      {/* COPYRIGHT */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 mt-10 text-center">
        <p>© {new Date().getFullYear()} Good Time. Todos los derechos reservados.</p>
        <p className="mt-2 md:mt-0">
          Desarrollado con React por <span className="text-[#a6754f] font-semibold">21Geral</span>
        </p>
      </div>
    </footer>
  );
}
