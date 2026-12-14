// Arma los links de contacto a partir de lo que se cargó en el listado

// "@local", "local" o "https://instagram.com/local" → { usuario: "@local", url }
function instagram(valor) {
  const texto = String(valor || "").trim();
  if (!texto) return null;
  const m = texto.match(/instagram\.com\/([A-Za-z0-9._]+)/i);
  const usuario = (m ? m[1] : texto.replace(/^@/, "")).replace(/[^A-Za-z0-9._]/g, "");
  if (!usuario) return null;
  return { usuario: "@" + usuario, url: `https://instagram.com/${usuario}` };
}

// Solo los números, para wa.me
function whatsapp(valor) {
  const numeros = String(valor || "").replace(/\D/g, "");
  if (!numeros) return null;
  return { numero: String(valor).trim(), url: `https://wa.me/${numeros}` };
}

// Link de Google Maps para la ubicación (si ya es un link, se usa tal cual)
function mapa(ubicacion, provincia) {
  const texto = String(ubicacion || "").trim();
  if (!texto) return null;
  if (/^https?:\/\//i.test(texto)) return texto;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${texto}, ${provincia}, Argentina`)}`;
}

// Página web → link absoluto (si se cargó "tienda.com" sin https:// el navegador lo tomaba como ruta del panel)
function web(valor) {
  const texto = String(valor || "").trim();
  if (!texto) return null;
  const url = /^https?:\/\//i.test(texto) ? texto : "https://" + texto.replace(/^\/+/, "");
  return { url, texto: url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "") };
}

const esLink = (texto) => /^https?:\/\//i.test(String(texto || "").trim());

module.exports = { linkInstagram: instagram, linkWhatsapp: whatsapp, linkMapa: mapa, linkWeb: web, esLink };
