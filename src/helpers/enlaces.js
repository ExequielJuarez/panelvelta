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

// Número en formato internacional de WhatsApp para Argentina (549 + área + número)
function numeroWhatsapp(valor) {
  let n = String(valor || "").replace(/\D/g, "");
  if (!n) return "";
  if (n.startsWith("0")) n = n.slice(1);
  if (n.length === 10) n = "549" + n; // 381 5555555 → 549381...
  else if (n.length === 12 && n.startsWith("54") && !n.startsWith("549")) n = "549" + n.slice(2); // falta el 9 de celular
  return n;
}

// Link que abre el chat directo (en la compu, panel.js lo cambia a WhatsApp Web)
function whatsapp(valor) {
  const numero = numeroWhatsapp(valor);
  if (!numero) return null;
  return { numero, url: `https://wa.me/${numero}` };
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
