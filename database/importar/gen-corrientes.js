// Genera corrientes-*.json. Fila: [nombre, dirección, teléfono Maps, instagram, seguidores, whatsapp, web]
const fs = require('fs');
const C = 'Corrientes';
const AREA = '0379';
function fmt(t) {
  t = (t || '').replace(/\D/g, '');
  if (!t) return '';
  if (t.startsWith(AREA + '15')) t = AREA + t.slice(6);
  if (/^4\d{6}$/.test(t)) t = AREA + t;
  const m = t.match(/^(0\d{3})(\d{3})(\d{4})$/);
  return m ? `${m[1]} ${m[2]}-${m[3]}` : t;
}
function waDe(t) { // 0379 + número que no empieza con 4 => celular
  t = (t || '').replace(/\D/g, '');
  if (t.startsWith(AREA + '15')) return '549' + AREA.slice(1) + t.slice(6);
  const m = t.match(new RegExp('^' + AREA + '(\\d{7})$'));
  if (m && m[1][0] !== '4') return '549' + AREA.slice(1) + m[1];
  return '';
}
const R = {
  'Ropa': [
    ['Castillo de la Mota', 'Carlos Pellegrini 1296', '03795313940', 'castillodelamota', 218],
    ['Etiqueta Rosa Showroom', 'Av. Gdor. Pujol 2011', '', 'etiquetarosastore', 24200, '5493794261865'],
    ['Tiendas Balbi', 'Junín 1131', '03794468300', 'tiendasbalbi', 265000],
    ['Cara Cruz', 'Hipólito Yrigoyen 1691', '03794272878', 'caracruz_indumentaria', 3039],
    ['Verbena Chic', 'Mendoza 864', '03794326719', 'verbenachic', 111000, '5493794326719', 'verbenachic.com.ar'],
    ['Casa del Pueblo', 'Junín 1363', '03794023722', 'casa.delpueblo', 17800, '5493794023722'],
    ['Upa Ropa Americana', 'Hipólito Yrigoyen 1444', '03795119671', 'uparopaamericana', 193000, '', 'uparopaamericana.mitiendanube.com'],
    ['Raffinata', '25 de Mayo 1011', '03794466052'],
    ['Pilchería Yose', 'Av. Pedro Ferré 1802', '03794701723', 'pilcheriayose', 6481, '', 'pilcheriayose.com.ar'],
    ['Legacy House', 'Catamarca 875', '03794230074', 'legacyhousecorrientes', 707],
    ['Alexandria Boutique', 'San Lorenzo', '03794879829', 'alexandria_boutique_', 8415, '5493794879829'],
    ['NBG Indumentaria', '9 de Julio 1616', '03794662479'],
    ['Textil Panamericana', 'San Juan 869', '03794460996', 'textil_panamericana', 26400],
    ['Lencería Julieta', 'Av. Ayacucho 2360', '03794231256', 'julietalencerias', 92100, '', 'lenceriajulieta.com'],
    ['Blazer I', 'Belgrano 2066', '03794431856', 'corrientesblazer', 1291],
    ['Bella Mía', 'Mendoza 885', '03794769474', 'bellamia194', 15200],
    ['Magdalena Boutique', '9 de Julio 1199', '03794656449', 'magdalena_boutiq', 16500, '5493794656449', 'magdalenaboutique.mitiendanube.com'],
    ['Las Bartolas', 'San Juan 869', '03794013417'],
    ['María e Básicos', 'Mariano Moreno 1115', '03794024123', 'mariae.basicos', 33600, '5493794024123'],
    ['Janá Tendencias', 'Tucumán 597', '0379154237511', 'janatendencias', 33900, '5493794237511'],
    ['Luan Boutique', 'Mendoza 785', '03794663199', 'luan.boutique48', 8931, '', 'luanboutique.com.ar'],
  ],
  'Informática': [
    ['Gaming City', 'Av. Raúl Alfonsín 3525', '03795160144', 'gamingcitycorrientes', 4453, '5493795160144'],
    ['Uno Informática', 'Hipólito Yrigoyen 799', '03794422762', 'unoinformaticaoficial', 1079, '5493795366266'],
    ['Pixel Informática', 'Belgrano 1588', '03794731313', 'pixelinformaticactes', 4095, '5493794590861', 'pixelinformatica.com.ar'],
    ['Corrientes Sistemas', 'Hipólito Yrigoyen 1659', '03794464264', 'corrientessistemas', 19600, '543794039573', 'corrientessistemas.com.ar'],
    ['PC24', '', '03795186301', 'pc24srl', 972, '', 'pc24cys.com.ar'],
    ['Digital World', 'Pío XII 1767', '03794781939', 'digital___world____', 26100, '', 'digitalworlddigitalsolution.com'],
    ['MB Computación', 'Av. Patagonia 3400', '03794447704', 'mb.computacion', 410],
    ['Electrónica Delta', 'Salta 842', '03794626013', 'electronica_delta_ctes', 1037],
    ['RedMil Informática', 'Iberá 2197', '03795022380', 'redmil.ok', 1104, '', 'tienda.redmil.com.ar'],
    ['Tressesenta Soluciones', 'Junín 1911', '03794007758', 'tressesenta.soluciones', 298, '5493794007758'],
    ['Nextcomputación', '25 de Mayo 718', '03794466263', 'nextcomputacion.ctes', 903, '543794466263', 'nextcomputacion.empretienda.com.ar'],
    ['Siglo XXI Servicios Informáticos', 'La Rioja 1303', '03794437423', '', 0, '', 'sigloxxicorrientes.com.ar'],
    ['Jagā Soluciones Informáticas', 'Junín 299', '03795014911', '', 0, '', 'jagasoluciones.com'],
    ['Compu Service', 'Lavalle 1717', '03794358328', 'compu.service1717', 1647],
    ['Servicios y Sistemas', 'San Martín 1180', '', 'serviciosysistemas.ctes', 1605, '', 'serviciosysistemas.com.ar'],
    ['Tecno Móvil', 'Catamarca 978', '03794033431', 'tecnomoviloficial', 75800, '5493794033431', 'tecnomoviloficial.com'],
    ['Flash Informática', 'Av. Pedro Ferré 2287', '03794897903'],
    ['L&L Tech', 'Pje. Ambae', '03794607398', 'l.l_tech', 434, '', 'lltechinfra.wixsite.com/tecnologia'],
    ['SuperTECH', 'Medrano 1165', '03794838517', 'supertech.serviciotecnico', 1257, '5493794838517', 'supertech-st.com.ar'],
    ['Zeta Accesorios Informáticos', 'Río Juramento 1159', '03794654215'],
    ['Studio Computers', 'Juan Gutenberg', '0379154632582', 'studiocomputers2018', 929, '', 'studiocomputers.mitiendanube.com'],
  ],
  'Insumos de barbería': [
    ['Cosmecap Insumos para Peluquería', 'Mz 76 A Casa 7', '03794931376', 'cosmecaph', 343],
    ['CyA Distribuciones', 'Playa Miramar 2870', '03794148815', 'cyadistribuciones', 853],
    ['Ego Profesional', 'Hipólito Yrigoyen 2040', '0379154685320', 'ego.profesional', 43400, '', 'egoprofesional.com.ar'],
    ['Mil Colores Insumos de Peluquería', 'C. Cartagena 4760', '03794619214'],
    ['Productos para Peluquerías Corrientes', 'Río Juramento 1159', '03794689071'],
    ['Mayorista MYA Victoria', 'Palmar Grande', '03794882336', '', 0, '', 'mayoristamyavictoria.empretienda.com.ar'],
    ['Keratin Corrientes', 'Belgrano 1906', '03795388171', 'keratinctes', 10500, '', 'pedix.app/keratinctes'],
    ['Siempre Viva', 'Guatemala 2800', '03624874373'],
    ['ALL Fashion Distribuidora', 'España 973', '03795001816', 'all_fashion_distribuidora', 8924, '5493795001816'],
    ['Rulos en Corrientes', 'Av. Argentina Rojas', '03794949695', 'rulos_en_corrientes', 5449, '', 'rulosencorrientes.empretienda.com.ar'],
    ['Lucila Insumos', 'Av. Juan D. Perón 5800', '03794349521', 'lucilainsumos', 1533, '5493794349521'],
    ['Beauty S.o.n', 'Hipólito Yrigoyen 1885', '03795189418', 'beautyson.ok', 11400, '5493795189418'],
    ['Productos Cabello Deseado', 'Pirovano 2874', '03795020045', 'cabellodeseado', 4032],
    ['Insumos de Peluquería y Barbería R', '', '03794928827'],
    ['Beauty Store', 'Bolívar 1202', '03794344931', 'beautystore.ctes', 17800, '5493794002459'],
    ['Star Beauty Distribuidora', 'Bolívar 660', '', 'starbeautyok', 8865, '5493794344941', 'starbeauty.com.ar'],
    ['Sandra tu Estilo', '', '03794872093', 'tu_estilo_sandra', 320],
    ['M.A.S. Distribuidora', 'Dr. Luis F. Leloir 214', '03794331819', '', 0, '', 'distribuidoramas.mitiendanube.com'],
    ['M&V Insumos de Peluquería', 'Lavalle 480', ''],
    ['Pelito', 'Av. Reg. Cazadores Correntinos', '03794147652'],
    ['Cosmética Capilar', 'Río Chico', ''],
    ['Idol Make Up Store', 'Salta 885', '0379154634859'],
  ],
  'Vinoteca': [
    ['La Bodega Cepas y Sabores', 'Santa Fe 1302', '03794736016', 'vinotecalabodegactes', 18600, '543794736016', 'vinotecalabodega2.mitiendanube.com'],
    ['La Toscana', 'Buenos Aires 1048', '03794434366', 'latoscanatdv', 3824, '543794010164'],
    ['Vinoteca Segura', 'Córcega 4464', '03794530865'],
    ['Favretto e Hijos', 'Av. 3 de Abril 671', '03794467452', 'favrettoehijos', 755, '543794037321'],
    ['DamaJuana Tienda de Vinos', 'San Martín 85', '03794000925', 'damajuanavinos', 3954],
    ['Terruá Vinoteca', '', '03794092218', 'terruavinoteca', 31],
    ['La Nueva Reserva', 'Plácido Martínez 1698', '03794432781', 'lanuevareserva.vinoteca', 3128],
    ['El Bunker', 'Salta 1430', '0379154561092', 'elbunkerctes', 245],
    ['Punto Bebidas', 'Lavalle 1202', '03794183410', 'puntobebidasctes', 20800, '543794312401'],
    ['Drink House', 'Hipólito Yrigoyen 1283', '03794016651', 'drinkhousecorrientes', 10500, '543794016651'],
    ['Vino&Co Tienda de Sabores', 'Las Violetas', '', 'vinoyco.tiendadesabores', 664],
    ['DoubleShots', 'Hipólito Yrigoyen 1735', '03794769626', 'doubleshotsctes', 231, '', 'doubleshots.mitiendanube.com'],
    ['La Felisa Vinos y Aceites', 'Av. Raúl Alfonsín 4247', '03795071318', 'lafelisasa', 2782],
    ['Enopatas Boutique de Bebidas', 'Belgrano 1336', '03795114293', 'enopatasarg', 5720],
    ['Distribuidora Jota Be', '', '03794866182', 'distribuidorajotabe', 21300, '', 'distribuidorajotabe.com.ar'],
    ['Drink Store', 'Hipólito Yrigoyen 1983', '', 'drinkstore_ctes', 366],
  ],
  'Librería': [
    ['Librería Mary', 'Av. Reg. Cazadores Correntinos', '03795060426', 'marylibreria', 20500, '5493795060426'],
    ['Danielle Distribuidora', 'Av. Raúl Alfonsín 4501', '03794945292', 'distribuidora_danielle', 17000],
    ['Librería Red', 'España 1053', '03794421648', 'redlibrerias', 17900, '543794005957'],
    ['Papelería Cromys', 'Hawai 3898', '03794018337', 'papeleria_cromys', 26200, '543794018337'],
    ['Librería El Aleph', 'Cristo Obrero 598', '03794678694'],
    ['Distribuidora Claudio', 'Carlos Pellegrini 799', '03794430254', '', 0, '', 'distribuidoraclaudio.com.ar'],
    ['Librería Santa Catalina', 'España 430', '03794877735', 'libreriasantacatalina_ctes', 319, '5493794877735'],
    ['Librería Güemes', 'Pres. Avellaneda 421', '03794943749', 'libreria.guemes', 4475],
    ['TiendaNea', 'Gutenberg 2262', '03795086750', 'tiendanea.com.ar', 7821, '', 'tiendanea.com.ar'],
    ['Papelera Fontán', 'Av. 3 de Abril 1452', '03794007318', 'papelerafontan', 53],
    ['Librería Y.E.S.', 'San Juan 580', '03794732111', 'yeslibreria', 5742, '', 'yesbooks.com.ar'],
    ['Kapykua Librería Gráfica', '', '03794210434', 'kapicua_libreria', 307],
    ['Librería Nelly', 'Junín 533', '03794503673'],
    ['La Cañita Venta de Libros', 'Mendoza 685', '03794753113', 'lacanitalibros', 4536],
    ['Tinta y Papel', 'Quintana 999', '03794002968', 'libreriatintaypapel', 10300, '', 'tintaypapel.com.ar'],
    ['Librería UniverCity', 'Mendoza 1428', '03794687004', 'tulibreriauniversitaria_', 389],
    ['Librería CompuAR', 'Av. Tte. Ibáñez 1268', '03795037090', 'compu_ar', 247, '543795037090'],
    ['Atenea Papelería Escolar', 'San Martín 1576', '03794694705'],
    ['Distribuidora CB', 'Hipólito Yrigoyen 2454', '03795622147', 'distribuidora.cb_', 1726, '5493794110743', 'distribuidoracb.com.ar'],
    ['ChanchoArt Papelería', 'Las Cuevas 2972', '', 'chanchoart.dyp', 128],
    ['Librería Birán', 'Pje. Birán 1420', '03794890155', 'libreriabiran', 162, '5493794890155', 'libreriabiran.com.ar'],
    ['Libros Curuzú Hnos Gómez', 'Lavalle 4292', '03794882666', 'libros_curuzu', 395],
    ['Dos Girasoles', '', '03794961272', 'dos.girasoles', 2816],
    ['Librería Bolívar', '', '03795366761', 'libreria_bolivar', 1214],
  ],
};
const arch = { 'Ropa': 'ropa', 'Informática': 'informatica', 'Insumos de barbería': 'barberia', 'Vinoteca': 'vinoteca', 'Librería': 'libreria' };
for (const [rubro, filas] of Object.entries(R)) {
  const out = filas.map(([n, d, t, ig, s, wa, web]) => {
    const o = { provincia: 'Corrientes', rubro, nombreLocal: n, ubicacion: d ? `${d}, ${C}` : C };
    if (ig) { o.instagram = '@' + ig; if (s) o.seguidores = s; }
    const w = wa || waDe(t); if (w) o.whatsapp = w;
    if (t) o.telefono = fmt(t);
    if (web) o.web = web;
    o.tieneWeb = !!web;
    return o;
  });
  fs.writeFileSync(`${__dirname}/corrientes-${arch[rubro]}.json`, JSON.stringify(out, null, 1));
  console.log(rubro, out.length);
}
