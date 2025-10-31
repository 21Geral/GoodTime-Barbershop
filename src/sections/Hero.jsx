import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero() {
  const slides = [
    {
      image: "https://img-new.cgtrader.com/items/2651449/f529fa2017/barbershop-3d-render-barber-shop-interior-design-3d-model-f529fa2017.webp",
    },
    {
      image: "https://img-new.cgtrader.com/items/3794504/af3711dff3/barber-shop-design-3d-model-af3711dff3.webp",
    },
    {
      image: "https://img-new.cgtrader.com/items/2651449/3118870bad/barbershop-3d-render-barber-shop-interior-design-3d-model-3118870bad.jpg",
    },
  ];

  const [current, setCurrent] = useState(0);

  // Cambio automático cada 6 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden font-[Poppins]">
      {/* Fondo dinámico */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slides[current].image}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${slides[current].image})`,
          }}
        />
      </AnimatePresence>

      {/* Capa oscura para legibilidad */}
      <div className="absolute inset-0 bg-black/25" />

      {/* Contenido centrado */}
      <div className="relative z-10 flex flex-col justify-center items-center text-center h-full px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold text-white mb-4"
        >
          <img src="/images/logo-sinfondo.png" alt="" />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 1 }}
          className="text-lg md:text-xl text-white max-w-2xl font-medium"
        >
          LA BARBERÍA MÁS ELEGANTE Y SOFISTICADA DE LIMA NORTE
        </motion.p>
      </div>
    </section>
  );
}
