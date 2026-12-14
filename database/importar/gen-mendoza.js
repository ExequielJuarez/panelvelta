// Genera mendoza-*.json. Fila: [nombre, dirección, teléfono Maps, instagram, seguidores, whatsapp, web]
const fs = require('fs');
const C = 'Mendoza';
const AREA = '0261';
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
const R = {
  'Ropa': [
    ['SEUS', 'Av. San Martín 913', '02614547392'],
    ['Casa Avellaneda', 'Av. San Martín 811', '02612786073', 'casa.avellaneda821', 22500, '5492612786073'],
    ['Distribuidora Mayorista Gonzi', 'San Luis 134', '02615614976', 'casagonzi', 14700, '5492615614976'],
    ['Dolce Moda', 'Galería Kolton', '02612528766', '', 0, '', 'dolcemoda.com.ar'],
    ['Weloveanana', 'Av. Pedro Molina 269', '02617068220', '', 0, '', 'weloveanana.com'],
    ['Outlet Factory Mayorista', 'Lavalle 119', '02615466843'],
    ['Nativo', 'Av. Colón 622', '02614233509'],
    ['Casa España', 'Montevideo 105', '02614237392'],
    ['Eva Morena Showroom', 'Mendoza', '02616393914', '', 0, '', 'evamorena.com'],
    ['El Ciclo Vintage', 'Primitivo de la Reta', ''],
    ['Osada', 'Catamarca 23', '02612351210'],
    ['Fiume Mendoza', 'Av. San Martín 845', '02613029770', '', 0, '', 'fiume.com.ar'],
    ['Eva Miller', 'Av. Colón 398', '02613079265', '', 0, '', 'evamiller.com'],
    ['T.G. Todos los Talles', 'Buenos Aires 49', '02617787908', 'tg_todos_los_talles', 2398],
    ['Mendoza Urbana', 'Mendoza', '02612532224', '', 0, '', 'mzaurbana.mitiendanube.com'],
    ['SARA.V', '9 de Julio 1555', '02616201674'],
    ['Vilnna Ropa Femenina', 'Paso de los Andes 613', '02612510362', '', 0, '', 'vilnna.com'],
    ['Siete Cumbres Ansilta', 'Av. San Martín 928', '02614252735', '', 0, '', 'sietecumbres.com.ar'],
    ['Testa Clothes', 'Tiburcio Benegas 730', '02616943494', '', 0, '', 'testaclothes.com'],
    ['La Feriaa de la Ropa', 'Av. San Martín 1622', '02612508826'],
    ['Roxis Chic', 'Patricias Mendocinas', '02614729258', 'roxischic', 6844],
    ['Ta Bueno Mayorista', 'Gral. Paz 35', '02615711979'],
    ['Kazandra', 'Av. Colón 580', '02615790218'],
    ['Mayorista de Ropa', 'Mendoza', '02615150021'],
    ['Bohemian Rose', '9 de Julio 1030', '', '', 0, '', 'bohemianrose.mitiendanube.com'],
    ['Niclothes', 'Buenos Aires 33', '02615869797', '', 0, '', 'niclothes.com.ar'],
    ['Adrenalina Estilo Urbano', 'Lavalle 22', '02615741561', '', 0, '', 'adrenalinaestilourbano.com.ar'],
    ['Mirkkema', '9 de Julio 1046', '02613068851', '', 0, '', 'mirkkema.mitiendanube.com'],
    ['Lu Báez', 'Av. San Martín 1112', '02616266926'],
    ['Madame Tricots', 'Av. España 1028', '02616659216', 'madame.tricots', 620],
    ['Puro Clothes', 'Av. Colón 423', '02616394209', 'puroclothes', 4337],
    ['Maldita Moda', 'Av. Colón 351', '02612695085', '', 0, '', 'malditamoda.com.ar'],
    ['Llévame Tienda Vintage', 'Necochea 1448', '', '', 0, '', 'llevamecontigotienda.empretienda.com.ar'],
    ['Andrea Pulido Indumentaria', 'Rivadavia 165', '02614296775'],
    ['Simone Indumentaria', 'Av. Colón 454', '02615107615'],
    ['Scarlet', 'Av. San Martín 1271', '', '', 0, '', 'scarletmza.com.ar'],
    ['ISA Boutique', 'Chacabuco 250', '02613970537'],
    ['Almendra', 'Buenos Aires 44', '02614204705'],
  ],
  'Informática': [
    ['AyP Computación', 'Salta 1384', '02616012099', '', 0, '', 'aypcomputacion.com'],
    ['Gamehard Computación', 'Av. San Martín 1233', '02617186196', '', 0, '', 'gamehard.com.ar'],
    ['Electrónica Mendoza', 'Lavalle 295', '02615676493', '', 0, '', 'electronicamendoza.com.ar'],
    ['Todo Computación', 'Lavalle 143', '02614201555', '', 0, '', 'tcmza.com.ar'],
    ['TiendaOP', 'Catamarca 356', '02612592084', '', 0, '', 'tiendaop.com.ar'],
    ['Gaming City Mendoza', 'Lavalle 334', '02613998443', 'gamingcitymendoza', 40100],
    ['Más Computación', 'Del Valle Iberlucea', '02613747712', '', 0, '', 'mascomputacion.com.ar'],
    ['InfoCuyo', 'Julio L. Aguirre', '02614237407', '', 0, '', 'infocuyo.com.ar'],
    ['Gen Digital', 'San Juan 1116', '02614200079', '', 0, '', 'gendigital.com.ar'],
    ['Intermza Informática', 'Penna 2031', '02615355395', '', 0, '', 'intermza.ar'],
    ['Milerprint', 'Entre Ríos 125', '02615530003'],
    ['Cuyo Digital', '9 de Julio 1130', '02615112205', '', 0, '', 'cuyodigital.com'],
    ['One Store Peatonal', 'Sarmiento 59', '0261155369323', '', 0, '', 'onestore.com.ar'],
    ['MendoHard', 'Pedro Vargas 565', '02612484343', '', 0, '', 'mendohard.com.ar'],
    ['Electrosof', 'Luzuriaga 384', '02614280975', '', 0, '', 'electrosof.com.ar'],
    ['Meraki Store', 'Metraux 506', '02616015837', '', 0, '', 'meraki-store.com.ar'],
    ['Importadora Leysa', 'San Luis 62', '02616182581', '', 0, '', 'importadoraleysa.com.ar'],
    ['Rix Distribuciones', 'Olascoaga 605', '02612163702'],
    ['SK Informática', 'Roque Sáenz Peña 955', '02616187143', '', 0, '', 'linktr.ee/sk.informatica'],
    ['5ta Informática', 'Granaderos 1404', '02612576006', '', 0, '', '5tainformatica.com.ar'],
    ['On Site Net Computación', '9 de Julio 1009', '02616907529', '', 0, '', 'onsitenet.com.ar'],
    ['Info Soporte', 'San Juan 752', '02612081583'],
    ['Tecno Express', 'Lavalle 79', '02614182691', '', 0, '', 'tecnoexpressmendoza.com.ar'],
    ['Servicio PC Mendoza', 'Lavalle 354', '02616093192', '', 0, '', 'serviciopcmendoza.com.ar'],
    ['Infoar Computación', 'Buenos Aires 292', '02617493577', '', 0, '', 'infoarcomputacion.com.ar'],
    ['Am Tecno', '9 de Julio 792', '02612520986', '', 0, '', 'am-tecno.com'],
    ['Informática Richardi', 'Paso de los Andes 1845', '02618007789'],
    ['Microlec', 'Av. España 1767', '02612546000'],
    ['ADN Servicios Informáticos', 'Av. Bandera de los Andes', '02613688606', '', 0, '', 'adnpc.com.ar'],
    ['RED-COM Mendoza', 'San Juan 742', '02615733908'],
    ['VF Computación', 'Leguizamón 50', '02615974182', '', 0, '', 'vfstore.ar'],
    ['Compugarage', 'Av. Godoy Cruz 394', '02612725958', '', 0, '', 'compugarage.com.ar'],
  ],
  'Insumos de barbería': [
    ['Loyal Insumos', 'Lavalle 171', '02615100033', '', 0, '', 'pedix.app/loyal-insumos'],
    ['Séneca Insumos', 'Paso de los Andes 1594', '02614168406', '', 0, '', 'senecainsumos.com.ar'],
    ['Pretty Chic Naturalmente', 'Av. Sarmiento 632', '02616578155'],
    ['Casa Rossi', 'Av. Las Heras 190', '02612537582'],
    ['Almacén del Peluquero', 'Av. José Vicente Zapata', '02616506007'],
    ['Black & White Mza', 'Roque Sáenz Peña 2010', '02617024436'],
    ['Distribuidora de Productos Capilares', 'Beltrán 1632', '02615902544'],
    ['Distribuidora Nilda', 'Paso de los Andes 2112', '02614284489', '', 0, '', 'distribuidoranilda.com.ar'],
    ['Las Margaritas', 'Mariano Necochea 55', '', '', 0, '', 'lasmargaritas.com.ar'],
    ['Old Barber Chair', 'Dorrego 3068', '02616659497', '', 0, '', 'oldbarberchair.com.ar'],
  ],
  'Vinoteca': [
    ['Casa de Vinos Mendoza', 'Arístides Villanueva', '02612531754'],
    ['Sol y Vino Mendoza', 'Av. Sarmiento 664', '0261152187748', '', 0, '', 'solyvinomendoza.com'],
    ['Alpataco Vinos', 'Sarmiento 184', '02614297386', '', 0, '', 'alpataco.com.ar'],
    ['La Casa del Vino Mendoza', 'Arístides Villanueva', '02612441990', 'lacasadelvinomendoza', 2592, '5492612441990'],
    ['Tradición Vinos', 'Av. España 2502', '02614301378', '', 0, '', 'tradicionvinos.com.ar'],
    ['Vinoteca Viognier', 'Amigorena 94', '02614297688'],
    ['Bodegón de La Sexta', 'Paso de los Andes 1908', '02616865800', '', 0, '', 'bodegondelasexta.com.ar'],
    ['ByB Vinoteca Mendoza', 'Av. Mitre 75', '02612069190'],
    ['1816 Casa de Vinos', 'Av. España 784', '02617051408'],
    ['La Barrica Vinoteca', 'El Zapallar', '02614716416', '', 0, '', 'vinoslabarrica.com'],
    ['Terraviva Vinos', 'Amigorena 54', '02615258526', '', 0, '', 'terravivavinotecamendoza.mitiendanube.com'],
    ['Wine Up Tienda de Vinos', 'Av. Belgrano 1202', '02612639436'],
    ['Vinoteca Elixir', 'Paso de los Andes 138', '02616088281', '', 0, '', 'elixirvinoteca.com'],
    ['Revana Wine House', 'Av. Perú 1033', '02612130200'],
    ['La Esquina del Vino', 'Mendoza', '02612431439', 'laesquinadelvino.mza', 1826],
    ['Malbec Wine Shop', 'Av. Sarmiento 766', '0261153342620', '', 0, '', 'linktr.ee/malbec.wineshop'],
    ['Tienda de Vinos Win Shop', 'Av. San Martín 1171', '02616610686'],
    ['Mala Boca Wines', 'Av. Perú 765', '02615520740'],
    ['Vinoteca Peatonal Wines', 'Peatonal Sarmiento 115', '0261154186021'],
  ],
  'Librería': [
    ['Distribuidora Perú', '9 de Julio 728', '02612466882', '', 0, '', 'distribuidoraperu.com.ar'],
    ['Librería Kiwi', 'Av. Juan B. Justo', '02616854450', '', 0, '', 'libreriaskiwi.mitiendanube.com'],
    ['Librería Antártida', 'Av. San Martín 1136', '02614252083'],
    ['Librería PB Mayorista', '25 de Mayo 48', '02612590608', '', 0, '', 'pizarrasblancas.com.ar'],
    ['Librería Bombal', 'Av. España 512', '02615350164', '', 0, '', 'distribuidorabombal.com.ar'],
    ['Librería J. Foschi', 'Videla Correa 20', '02616542901', 'libreriafoschi', 1460],
    ['Librería Boga Arte', 'Av. Colón 122', '02614292691', '', 0, '', 'libreriaboga.com.ar'],
    ['Casa Segal', 'Av. Godoy Cruz 175', '02614233230', '', 0, '', 'casa-segal.com'],
    ['Papelería Entre Ríos', 'Av. San Martín 1126', '02614413550', '', 0, '', 'papeleriaentrerios.com'],
    ['Ricardo Fernández Mayorista', 'Av. San Martín 2449', '02616108875', '', 0, '', 'rfmayorista.com.ar'],
    ['Librería Benticuaga', 'Av. Boulogne Sur Mer', '02615572089'],
    ['Librería y Regalería Parque', 'Carlos Pellegrini 441', '02616426147'],
    ['Megamayorista', 'Urquiza 37', '02614257769', '', 0, '', 'megamayorista.com'],
    ['Rabbit', 'Remedios de Escalada', '02613629630', '', 0, '5492613629630'],
    ['Librería Ceverino', 'Olascoaga 473', '02617730721'],
    ['Librería Horus', 'Moldes 55', '02613433434', '', 0, '', 'horuslibreria.com.ar'],
    ['Librería Imperial', 'Gutiérrez 82', '02616173092'],
    ['Centro Internacional del Libro', 'San Juan 1649', '02616797857'],
    ['Papelera Comercial', 'San Juan 542', '02616571222'],
    ['Flauer Librería Papelería', 'Uruguay 547', '02615722209'],
    ['Dispak Distribuidora Papelera', 'Cnel. Plaza 538', '02617032062'],
    ['Librería Rey Sol', 'Mendoza', '02615950345'],
    ['Librería Juguetería Gabriel', 'Arístides Villanueva', '02615440535'],
    ['Librería Garabato\'s', 'José Federico Moreno', '02612485974'],
    ['Papermax', 'La Barraca Mall', '02616541482'],
    ['Lo Que Buscas Librería', 'San Juan de Dios 724', '02617514338'],
    ['Ludditas Mendoza', 'San Juan 1014', '02616406073', '', 0, '', 'ludditasmendoza.ar'],
    ['Casarosario Store Libros', 'Salta 2560', '02614197816'],
    ['Librería Cromo', 'Paso de los Andes 1796', '02614287456'],
    ['Acrom Mendoza', 'Av. Mitre', '02615729987', '', 0, '', 'acrom.com.ar'],
    ['Librería Ángeles', 'Mendoza', '02613029546', '', 0, '', 'angeleslibreria.ar'],
  ],
};
const arch = { 'Ropa': 'ropa', 'Informática': 'informatica', 'Insumos de barbería': 'barberia', 'Vinoteca': 'vinoteca', 'Librería': 'libreria' };
for (const [rubro, filas] of Object.entries(R)) {
  const out = filas.map(([n, d, t, ig, s, wa, web]) => {
    const o = { provincia: 'Mendoza', rubro, nombreLocal: n, ubicacion: d ? `${d}, ${C}` : C };
    if (ig) { o.instagram = '@' + ig; if (s) o.seguidores = s; }
    const w = wa || waDe(t); if (w) o.whatsapp = w;
    if (t) o.telefono = fmt(t);
    if (web) o.web = web;
    o.tieneWeb = !!web;
    return o;
  });
  fs.writeFileSync(`${__dirname}/mendoza-${arch[rubro]}.json`, JSON.stringify(out, null, 1));
  console.log(rubro, out.length);
}
