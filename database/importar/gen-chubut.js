// Genera chubut-*.json. Fila: [nombre, dirección, teléfono Maps, instagram, seguidores, whatsapp, web]
const fs = require('fs');
const C = 'Rawson';
const AREA = '0280';
function fmt(t) {
  t = (t || '').replace(/\D/g, '');
  if (!t) return '';
  if (t.startsWith(AREA + '15')) t = AREA + t.slice(6);
  if (/^4\d{6}$/.test(t)) t = AREA + t;
  const m = t.match(/^(0\d{3})(\d{3})(\d{4})$/);
  return m ? `${m[1]} ${m[2]}-${m[3]}` : t;
}
function waDe(t) { // 0376 + número que no empieza con 4 => celular
  t = (t || '').replace(/\D/g, '');
  if (t.startsWith(AREA + '15')) return '549' + AREA.slice(1) + t.slice(6);
  const m = t.match(new RegExp('^' + AREA + '(\\d{7})$'));
  if (m && m[1][0] !== '4') return '549' + AREA.slice(1) + m[1];
  return '';
}
const T = 'Trelew';
const R = {
  'Ropa': [
    ['Bendita Patagonia', 'Av. Sarmiento 453', '02804510829'],
    ['Tienda Amigos', 'Gregorio Mayo 299', '02804484067'],
    ['Lola Indumentaria', 'Av. San Martín 36', '02804412336'],
    ['Sauris', 'Av. Sarmiento 471', '02804482844'],
    ['Brava', 'Mariano Moreno 506', '02804272537'],
    ['Frida Indumentaria', 'Av. Sarmiento 474', '02804576444'],
    ['Atómica Indumentaria Femenina', 'Antonio Oneto 126', '02805012566', 'atomica_oficial', 57800, '', 'roomby.app/t/atomica'],
    ['Sport Shop Rawson', 'Luis Costa 100', '02804240454'],
    ['Pedí Un Deseo', 'Mariano Moreno 510', '02804273834'],
    ['Rony Sport', 'Mariano Moreno 729', '02804410193'],
    ['Hijas del Rigor', 'Gdor. Fontana', '', 'hijasdel_rigor', 224],
    ['INDY Skate Shop', 'Av. Sarmiento 440', '02804191563', '', 0, '', 'indy.com.ar'],
    ['Ina Secret', 'Gregorio Mayo 191', '02804729065'],
    ['FLY Ropa Deportiva', 'Av. Sarmiento 622', '02804957667'],
    ['Broer', 'Av. Sarmiento 720', '02804973883'],
    ['Vezeta Store', 'Av. Sarmiento 656', '02804661402', '', 0, '', 'vezetastore.com.ar'],
    ['Meraki Lingerie', '', '02804877763', '', 0, '542804877763'],
    ['Zhuka Indumentaria', 'Los Sauces 246', '0280154832617'],
    ['Roma Lencería', '', '02804967401'],
    ['Kokoie', 'Marconi 242, ' + T, '02804955135'],
    ['Fight Indumentaria', 'Marconi 627, ' + T, '02804329545'],
    ['Onix Trelew', 'San Martín 737, ' + T, '02804357527'],
    ['Fémina Patagonia', 'San Martín 703, ' + T, '02804837072'],
    ['Lencería Nara', 'Belgrano 441, ' + T, '02804363324', 'lencerianara', 5657],
    ['Mily Modas', '25 de Mayo 1249, ' + T, '02804427426'],
    ['Kapho Deportes', '25 de Mayo 213, ' + T, '02804729275', '', 0, '', 'kaphodeportes.com'],
    ['Prianna', 'Julio A. Roca, ' + T, '02804616758', '', 0, '', 'prianna.com.ar'],
    ['Fussion', 'Mitre 262, ' + T, '02804420050'],
    ['Cardón Trelew', 'Rivadavia 215, ' + T, '02804570254'],
    ['Diosas Indumentaria Femenina', 'Av. Fontana 438, ' + T, '02804429286'],
    ['El Placard', '25 de Mayo 269, ' + T, '02804659196'],
    ['Sol y Luna', '28 de Julio 491, ' + T, '02804374193'],
    ['Lo Veo Lo Quiero', 'Don Bosco, ' + T, '02804307652'],
    ['Es Muy Chic', 'Italia 271, ' + T, '02804238070', 'es.muy.chic', 3911, '542804238070'],
    ['Plan B Trelew', '25 de Mayo 124, ' + T, '0280154575112'],
    ['Aire Libre', '28 de Julio 553, ' + T, '02804438430'],
  ],
  'Informática': [
    ['MAS Tecnología', 'Don Bosco 350', '02804430810'],
    ['LAN Soluciones Tecnológicas', 'Av. Hudson', '02804777200', '', 0, '', 'lan-rawson.com'],
    ['iTech Informática Rawson', 'Tucumán 16', '02804386944', '', 0, '', 'itechrawson.com.ar'],
    ['Uv Mundo Digital', 'Av. Vucetich 742', '02804627900'],
    ['Zona Tecno Sur', 'Caer Antur 1320', '02804679644', '', 0, '', 'zonatecnosur.com.ar'],
    ['Digit@lstores', 'Av. San Martín 252', '02804778721'],
    ['Gaming Playa Unión', 'Carlos Ameghino 535, Playa Unión', '', 'playa_union_gaming', 183],
    ['Digitalk', 'Av. Sarmiento 542', '02804398887'],
    ['Axis Informática', '9 de Julio 453, ' + T, '02805020701', '', 0, '', 'axiscomputacion.com'],
    ['Delta Computación', 'Pellegrini 389, ' + T, '02804425306'],
    ['Compunet Informática', 'Don Bosco 72, ' + T, '02804428522'],
    ['Pc&Tools By Félix', 'Furci 1182, ' + T, '02804673416', '', 0, '', 'trelewcomputacion.com'],
    ['Datanova', 'A. P. Bell 784, ' + T, '02804677357'],
    ['Técnico Trelew', 'Remedios de Escalada, ' + T, '02804207385', '', 0, '', 'linktr.ee/tecnicotrelew'],
    ['Next Computación', 'España 56, ' + T, '02804409009'],
    ['Lenka Informática', 'Pellegrini 1652, ' + T, '02804409420', '', 0, '', 'lenkainformatica.com'],
    ['Patagonia Digital', 'Don Bosco 348, ' + T, '02804665233', '', 0, '', 'patagoniadigitaltw.com'],
    ['Datronic Tecno', '25 de Mayo 568, ' + T, '02804605125', '', 0, '', 'datronic.com.ar'],
    ['Trelew Digital', 'Pellegrini 581, ' + T, '0280155092175'],
    ['Master PC Computación', 'Cruz del Sur 3130, ' + T, '02804264508'],
    ['F5 Tecnología', T, '02804821687', 'f5tecnologiatw', 992],
    ['Libtech Librería e Informática', 'Moreno 395, ' + T, '02804963380'],
    ['TM Informática', 'Pellegrini 325, ' + T, '02804420182'],
    ['ON W', 'Maipú 1421, ' + T, '02804005433', '', 0, '', 'beacons.ai/on_w'],
  ],
  'Insumos de barbería': [
    ['Nails Deco y Belleza', 'Av. San Martín 470', '02804848968'],
    ['Stan Beauty Shop', 'Belgrano 436', '02804377500'],
    ['Insumos Barberías', 'Roque Sáenz Peña 73', '02804705168', '', 0, '', 'insumosbarberias.com.ar'],
    ['Dayloplas Trelew', 'Ameghino 375, ' + T, '02804572413'],
  ],
  'Vinoteca': [
    ['La Bodeguita', 'Lewis Jones 326', '', '', 0, '542804369983'],
    ['Vinería Mario', '', '02804425275'],
    ['La Barrica de Kako', 'Inmigrantes 185', '02804674896'],
    ['El Galpón de Milo', 'Bolivia 2310, ' + T, '02804582782'],
    ['Mishé Tienda de Bebidas', 'Pellegrini 1616, ' + T, ''],
    ['RP Vinos y Espumantes', 'Alem, ' + T, '02235023801'],
    ['Segovia Wines', 'Abraham Mathews 124, ' + T, '02804589148'],
    ['CAVA', 'Musters 2022, ' + T, '02804016863'],
    ['Perro Bravo Licorería', '9 de Julio 336, ' + T, '02804010090'],
  ],
  'Librería': [
    ['Librería El Tano', '', '02804617526'],
    ['Librería Oñate', 'Av. Tte. Coronel Murga', '02804413303', '', 0, '', 'libreriaonate.com.ar'],
    ['Carmela', 'Don Bosco 95', '02804671144'],
    ['MOR Librería de Mar', 'José Coronel 321', '02804033611', 'mor_libreriademar', 1575, '5492804033611'],
    ['Librería MIX', 'Belgrano 664, ' + T, '02804567927', '', 0, '', 'mixlibreria.com.ar'],
    ['AyB Librería Comercial', 'Pje. San Juan 263, ' + T, '02804434687'],
    ['Librería Family', 'Pellegrini 1458, ' + T, '02804423426'],
    ['Librería y Regalería Papelito', 'Musters 1906, ' + T, '02804271667'],
    ['ABG Librería & Juguetería', 'Julio A. Roca, ' + T, '0280154420937', '', 0, '', 'abgmayorista.com'],
    ['Librería Oriol', '25 de Mayo 1601, ' + T, '02804970496'],
    ['EcoTecno Librería', 'Remedios de Escalada, ' + T, '02804617494'],
    ['Agencia Sur Librerías', 'Rivadavia 434, ' + T, '02804436564', '', 0, '', 'agenciasur.com.ar'],
    ['Librería Morón Textos', 'Belgrano 220, ' + T, '02804421258'],
    ['Papelera Pailacura', 'Edison 453, ' + T, '02804628141', '', 0, '', 'pailacura.com'],
    ['Los 3 Magos', '25 de Mayo 33, ' + T, '02804432959', '', 0, '', 'los3magos.com.ar'],
    ['Boutique del Libro', 'Rivadavia 256, ' + T, '02804361066'],
    ['Leda Libros', 'Urquiza 237, ' + T, '02804669878'],
    ['Distrilew Mayorista', 'Edison 250, ' + T, '02804438424', '', 0, '', 'distrilew.com.ar'],
    ['Faustino Librería', '25 de Mayo 890, ' + T, '02804300537'],
    ['Librería Refugio', 'España 190, ' + T, '02804302444'],
    ['Librería y Regalería AURA', 'Lloyd Jones 1205, ' + T, '02804874389'],
    ['Didactikids', 'Av. Fontana 341, ' + T, '02804556080', '', 0, '', 'didactikidstrelew.mitiendanube.com'],
  ],
};
const arch = { 'Ropa': 'ropa', 'Informática': 'informatica', 'Insumos de barbería': 'barberia', 'Vinoteca': 'vinoteca', 'Librería': 'libreria' };
for (const [rubro, filas] of Object.entries(R)) {
  const out = filas.map(([n, d, t, ig, s, wa, web]) => {
    const o = { provincia: 'Chubut', rubro, nombreLocal: n, ubicacion: d ? (d.includes(T) ? d : `${d}, ${C}`) : C };
    if (ig) { o.instagram = '@' + ig; if (s) o.seguidores = s; }
    const w = wa || waDe(t); if (w) o.whatsapp = w;
    if (t) o.telefono = fmt(t);
    if (web) o.web = web;
    o.tieneWeb = !!web;
    return o;
  });
  fs.writeFileSync(`${__dirname}/chubut-${arch[rubro]}.json`, JSON.stringify(out, null, 1));
  console.log(rubro, out.length);
}
