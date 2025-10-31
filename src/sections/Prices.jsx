import { motion } from "framer-motion";

const services = [
  { title: "Corte para niños", price: "S/ 25.00" },
  { title: "Degradados", price: "S/ 30.00" },
  { title: "Diseños", price: "S/ 35.00" },
  { title: "Tinturación", price: "S/ 60.00" },
  { title: "Afeitado", price: "S/ 20.00" },
  { title: "Peinado", price: "S/ 25.00" },
];

export default function BarberPrices() {
  return (
    <section id="prices" className="bg-[#0f0f0f] text-[#eeebe4] py-14 px-6 font-[Poppins]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-center text-4xl md:text-5xl font-bold mb-10 tracking-wide">Precios</h2>

        <ul className="divide-y divide-[#eeebe4]/40 border-t border-b border-[#eeebe4]/40">
          {services.map((service, index) => (
            <motion.li
              key={service.title}
              className="flex justify-between items-center py-4 md:py-6 text-lg md:text-xl uppercase tracking-wide relative overflow-hidden"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
              whileHover={{
                color: "#a6754f",
                x: 8,
                transition: { duration: 0.2 },
              }}
            >
              <span className="relative before:absolute before:left-0 before:bottom-0 before:h-0.5 before:w-0 before:bg-[#a6754f] hover:before:w-full before:transition-all before:duration-500">
                {service.title}
              </span>
              <motion.span
                className="font-semibold text-[#eeebe4]"
                whileHover={{
                  scale: 1.1,
                  textShadow: "0px 0px 10px #eeebe4",
                }}
              >
                {service.price}
              </motion.span>
            </motion.li>
          ))}
        </ul>

        <div className="text-center mt-10 text-[#eeebe4]/70 italic text-base tracking-wide">
          Todos nuestros precios incluyen asesoría de estilo personalizada
        </div>
      </div>
    </section>
  );
}
