import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function ContactInfo() {
  const locations = [
    {
      title: "Sede Principal",
      address: "Av. Buenos Aires 1187, Puente Piedra 15118",
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3904.6753504281396!2d-77.08513963185761!3d-11.85798317252264!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105d6b14d33914f%3A0x23c46cfb94855fd7!2sAv.%20Buenos%20Aires%201187%2C%20Puente%20Piedra%2015118!5e0!3m2!1ses!2spe!4v1761846698935!5m2!1ses!2spe",
    },
    {
      title: "Sede Norte",
      address: "Sucre 310, Puente Piedra 15113",
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d710.4587695739455!2d-77.07848014152411!3d-11.86676122003224!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105d1350cfc7adf%3A0xaafe413112d185de!2sSucre%20310%2C%20Puente%20Piedra%2015113!5e0!3m2!1ses-419!2spe!4v1761919578011!5m2!1ses-419!2spe",
    },
  ];

  return (
    <section id="directions" className="bg-[#eeebe4] py-20 px-6 md:px-12 font-['Poppins']">
      {/* 🔹 Título */}
      <div className="max-w-6xl mx-auto text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-[#3b2d1f] uppercase tracking-wide"
        >
          Nuestras Sedes
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-[#6b5b4b] mt-3"
        >
          Cada vez más cerca de ti
        </motion.p>
        <div className="mx-auto mt-3 w-24 h-1 bg-[#a6754f] rounded-full"></div>
      </div>

      {/* 🔹 Contenedor de mapas */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {locations.map((loc, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className=" overflow-hidden shadow-xl border border-[#a6754f30] bg-white hover:shadow-2xl hover:border-[#a6754f80] active:border-[#a6754f80] transition-all duration-300"
          >
            <div className="relative w-full h-[400px]">
              <iframe
                src={loc.map}
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Info debajo del mapa */}
            <div className="p-6 text-center">
              <h3 className="text-2xl font-semibold text-[#3b2d1f] mb-2 flex justify-center items-center gap-2">
                <MapPin className="text-[#a6754f]" size={22} />
                {loc.title}
              </h3>
              <p className="text-[#6b5b4b]">{loc.address}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
