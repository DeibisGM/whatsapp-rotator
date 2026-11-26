// Redirige a uno de los números de WhatsApp (Costa Rica, +506), al azar en cada visita.
// EDITA ESTA LISTA con los números reales: código de país 506 + 8 dígitos, sin "+" ni espacios.
const NUMBERS = [
  "50600000001", // PLACEHOLDER 1
  "50600000002", // PLACEHOLDER 2
  "50600000003", // PLACEHOLDER 3
];

module.exports = (req, res) => {
  const number = NUMBERS[Math.floor(Math.random() * NUMBERS.length)];
  const text = req.query && req.query.text ? `?text=${encodeURIComponent(req.query.text)}` : "";

  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.redirect(302, `https://wa.me/${number}${text}`);
};
