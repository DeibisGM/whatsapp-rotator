// Redirige a uno de los números de WhatsApp (Costa Rica, +506), al azar en cada visita.
// Números de prueba (canales públicos de empresas). Formato: 506 + 8 dígitos, sin "+".
const NUMBERS = [
  "50686397270", // Banco Nacional (asistente virtual)
  "50687429595", // BAC Credomatic
  "50670824980", // Samsung Costa Rica
];

module.exports = (req, res) => {
  const number = NUMBERS[Math.floor(Math.random() * NUMBERS.length)];
  const text = req.query && req.query.text ? `?text=${encodeURIComponent(req.query.text)}` : "";

  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.redirect(302, `https://wa.me/${number}${text}`);
};
