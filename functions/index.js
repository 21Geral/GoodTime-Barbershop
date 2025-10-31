const functions = require("firebase-functions");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");

admin.initializeApp();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: functions.config().gmail.user,
    pass: functions.config().gmail.pass,
  },
});

// 📩 Función que se ejecuta al crear una nueva reserva
exports.enviarCorreosReserva = functions.firestore.document("reservas/{reservaId}").onCreate(async (snap, context) => {
  const data = snap.data();

  const adminMail = {
    from: "BarberShop 💈 <tubarberia@gmail.com>",
    to: "admin@tubarberia.com",
    subject: "Nueva reserva recibida 💈",
    html: `
        <h2>Nueva cita reservada</h2>
        <p><b>Nombre:</b> ${data.nombre}</p>
        <p><b>Correo:</b> ${data.correo}</p>
        <p><b>Fecha:</b> ${data.fecha}</p>
        <p><b>Hora:</b> ${data.hora}</p>
        <p><b>Celular:</b> ${data.celular}</p>
        <p><b>Personas:</b> ${data.personas}</p>
        <p><b>Servicio:</b> ${data.servicio}</p>
        <p><b>Mensaje:</b> ${data.mensaje || "(sin mensaje)"}</p>
      `,
  };

  const userMail = {
    from: "BarberShop 💈 <tubarberia@gmail.com>",
    to: data.correo,
    subject: "Confirmación de tu cita 💈",
    html: `
        <h2>¡Hola ${data.nombre}!</h2>
        <p>Gracias por reservar con <b>GoodTime BarberShop</b>. Aquí los detalles de tu cita:</p>
        <ul>
          <li><b>Fecha:</b> ${data.fecha}</li>
          <li><b>Hora:</b> ${data.hora}</li>
          <li><b>Servicio:</b> ${data.servicio}</li>
        </ul>
        <p>Te esperamos con gusto 💈</p>
      `,
  };

  try {
    await transporter.sendMail(adminMail);
    await transporter.sendMail(userMail);
    console.log("Correos enviados correctamente.");
  } catch (error) {
    console.error("Error enviando correos:", error);
  }
});
