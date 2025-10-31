import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    fecha: "",
    hora: "",
    servicio: "",
    celular: "",
  });

  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [metodo, setMetodo] = useState("correo");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 Validaciones de fecha, hora y celular
  const validarFormulario = () => {
    const hoy = new Date();
    const fechaSeleccionada = new Date(formData.fecha + "T" + formData.hora);
    const diaSemana = fechaSeleccionada.getDay(); // 0=Domingo, 6=Sábado

    // Validar fecha pasada
    if (fechaSeleccionada < hoy) {
      setStatus({
        type: "error",
        message: "La fecha y hora seleccionadas no pueden ser anteriores a hoy.",
      });
      return false;
    }

    // Validar horario según día
    const horaSeleccionada = parseInt(formData.hora.split(":")[0], 10);
    const minutos = parseInt(formData.hora.split(":")[1], 10);

    let horaValida = false;

    if (diaSemana >= 1 && diaSemana <= 6) {
      // Lunes a Sábado
      horaValida =
        (horaSeleccionada > 9 && horaSeleccionada < 20) || (horaSeleccionada === 9 && minutos >= 0) || (horaSeleccionada === 20 && minutos === 0);
    } else if (diaSemana === 0) {
      // Domingo
      horaValida =
        (horaSeleccionada > 10 && horaSeleccionada < 17) || (horaSeleccionada === 10 && minutos >= 0) || (horaSeleccionada === 17 && minutos === 0);
    }

    if (!horaValida) {
      setStatus({
        type: "error",
        message: "El horario de atención es:\nLunes a Sábado: 9:00 AM - 8:00 PM\nDomingo: 10:00 AM - 5:00 PM.",
      });
      return false;
    }

    // Validar celular (solo números y 9 dígitos)
    const celularRegex = /^[0-9]{9}$/;
    if (!celularRegex.test(formData.celular)) {
      setStatus({
        type: "error",
        message: "El número de celular debe tener 9 dígitos numéricos.",
      });
      return false;
    }

    return true;
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    if (!validarFormulario()) return;

    if (metodo === "whatsapp") {
      sendWhatsApp();
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      // === ENVÍO AL USUARIO ===
      await emailjs.send("service_2499r3x", "template_j2zcyc4", formData, "hfnPlBXPHnbhjJPY7");

      // === ENVÍO AL ADMIN ===
      await emailjs.send("service_2499r3x", "template_jxz4cjs", formData, "hfnPlBXPHnbhjJPY7");

      setStatus({
        type: "success",
        message: "¡Tu reserva fue enviada con éxito! Te llegará un correo con los detalles.",
      });
      setFormData({
        nombre: "",
        email: "",
        fecha: "",
        hora: "",
        servicio: "",
        celular: "",
      });
    } catch (error) {
      console.error("Error al enviar el correo:", error);
      setStatus({
        type: "error",
        message: "Ocurrió un error al enviar la reserva. Intenta nuevamente.",
      });
    } finally {
      setLoading(false);
    }
  };

  const sendWhatsApp = async () => {
    const mensaje = `Hola, soy ${formData.nombre}. Quisiera reservar una cita para ${formData.servicio} el ${formData.fecha} a las ${formData.hora}. Mi número es ${formData.celular}.`;

    try {
      await emailjs.send("service_2499r3x", "template_jxz4cjs", formData, "hfnPlBXPHnbhjJPY7");
      console.log("Notificación enviada al admin con éxito");
    } catch (error) {
      console.error("Error al notificar al admin:", error);
    }

    const numero = "51943977461"; // tu número sin "+"
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-lg mx-auto my-16 bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-[#e4d6c1] font-[poppins]"
    >
      <h2 id="contact" className="text-2xl font-semibold text-center mb-6 text-[#3b2f2f]">
        Envíanos un mensaje
      </h2>
      <div className="flex justify-center gap-6 mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="radio" name="metodo" value="correo" checked={metodo === "correo"} onChange={(e) => setMetodo(e.target.value)} />
          <span>Enviar por Correo</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="radio" name="metodo" value="whatsapp" checked={metodo === "whatsapp"} onChange={(e) => setMetodo(e.target.value)} />
          <span>Enviar por WhatsApp</span>
        </label>
      </div>

      <form onSubmit={sendEmail} className="space-y-4">
        <input
          type="text"
          name="nombre"
          placeholder="Tu nombre"
          value={formData.nombre}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#a6754f]"
        />
        <input
          type="email"
          name="email"
          placeholder="Tu correo"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#a6754f]"
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="date"
            name="fecha"
            value={formData.fecha}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg p-3"
          />
          <input
            type="time"
            name="hora"
            value={formData.hora}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg p-3"
          />
        </div>
        <motion.div whileHover={{ scale: 1.01 }}>
          <select
            name="servicio"
            value={formData.servicio}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg p-3 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#a6754f] appearance-none cursor-pointer"
          >
            <option className="text-gray-300" value="" disabled hidden>
              Selecciona un servicio
            </option>
            <option value="Corte para niños">Corte para niños</option>
            <option value="Degradados">Degradados</option>
            <option value="Diseños">Diseños</option>
            <option value="Tinturación">Tinturación</option>
            <option value="Afeitado">Afeitado</option>
            <option value="Peinado">Peinado</option>
          </select>
        </motion.div>
        <input
          type="tel"
          name="celular"
          placeholder="Celular"
          value={formData.celular}
          onChange={(e) => {
            // Permitir solo números
            const value = e.target.value.replace(/\D/g, "");
            // Máximo 9 dígitos
            if (value.length <= 9) {
              setFormData({ ...formData, celular: value });
            }
          }}
          required
          className="w-full border border-gray-300 rounded-lg p-3"
          pattern="[0-9]{9}"
          inputMode="numeric"
          title="Ingresa un número de 9 dígitos"
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full text-white font-semibold py-3 rounded-lg transition-all duration-300 ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#a6754f] hover:bg-[#8b5d3b]"
          }`}
        >
          {loading ? "Enviando..." : metodo === "whatsapp" ? "Enviar por WhatsApp" : "Enviar por Correo"}
        </button>
      </form>

      {status.message && (
        <p className={`text-center mt-4 font-medium ${status.type === "error" ? "text-red-500" : "text-[#8b5d3b]"}`}>{status.message}</p>
      )}
    </motion.div>
  );
};

export default Contact;
