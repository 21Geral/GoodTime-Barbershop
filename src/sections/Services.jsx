import { motion } from "framer-motion";

const services = [
  { title: "Corte para niños", img: "/images/service1.jpg" },
  { title: "Degradados", img: "/images/service2.jpg" },
  { title: "Diseños", img: "/images/service3.jpg" },
  { title: "Tinturación", img: "/images/service6.png" },
  { title: "Afeitado", img: "/images/service5.jpg" },
  { title: "Peinado", img: "/images/service4.jpg" },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#eeebe4] py-16 font-[Poppins]">
      <div className="max-w-6xl mx-auto text-center mb-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#3b2d1f] uppercase tracking-wide">Nuestros Servicios</h2>
        <p className="text-[#6b5b4b] mt-3">Elegancia, precisión y estilo para cada cliente.</p>
        <div className="mx-auto mt-2 w-20 h-0.5 bg-[#a6754f]"></div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-5xl mx-10 xl:mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }} // 👈 siempre se anima al entrar
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex flex-col items-center group cursor-pointer"
          >
            {/* Imagen cuadrada */}
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="relative w-full aspect-square  overflow-hidden shadow-md"
            >
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-full object-cover  group-hover:brightness-90 transition-all duration-500"
              />
              {/* Borde decorativo */}
              <div className="absolute inset-0 border-4 border-transparent  group-hover:border-[#a6754f] transition-all duration-500"></div>
            </motion.div>

            {/* Título fuera de la card con mismo hover */}
            <div className="mt-2 text-center group-hover:scale-105 transition-all duration-500">
              <h3 className="text-xl md:text-2xl font-semibold text-[#3b2d1f] uppercase tracking-wide group-hover:text-[#a6754f] transition-colors duration-500">
                {service.title}
              </h3>
              <div className="mx-auto mt- w-10 h-0.5 bg-[#a6754f] group-hover:w-16 transition-all duration-500"></div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
