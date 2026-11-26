// Redirige a uno de los números de WhatsApp, elegido al azar en cada visita.
// Configura los números en Vercel: WHATSAPP_NUMBERS="51999111222,51999333444,51999555666"
const DEFAULT_NUMBERS = ["51900000001", "51900000002", "51900000003"];

module.exports = (req, res) => {
  const fromEnv = (process.env.WHATSAPP_NUMBERS || "")
    .split(",")
    .map((n) => n.replace(/\D/g, ""))
    .filter(Boolean);
  const numbers = fromEnv.length ? fromEnv : DEFAULT_NUMBERS;

  const number = numbers[Math.floor(Math.random() * numbers.length)];
  const text = req.query && req.query.text ? `?text=${encodeURIComponent(req.query.text)}` : "";

  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.redirect(302, `https://wa.me/${number}${text}`);
};
