// Genera larioja-*.json. Fila: [nombre, dirección, teléfono Maps, instagram, seguidores, whatsapp, web]
const fs = require('fs');
const C = 'La Rioja';
const AREA = '0380';
function fmt(t) {
  t = (t || '').replace(/\D/g, '');
  if (!t) return '';
  if (t.startsWith(AREA + '15')) t = AREA + t.slice(6);
  if (/^4\d{6}$/.test(t)) t = AREA + t;
  const m = t.match(/^(0\d{3})(\d{3})(\d{4})$/);
  return m ? `${m[1]} ${m[2]}-${m[3]}` : t;
}
function waDe(t) { // 0380 + número que no empieza con 4 => celular
  t = (t || '').replace(/\D/g, '');
  if (t.startsWith(AREA + '15')) return '549' + AREA.slice(1) + t.slice(6);
  const m = t.match(new RegExp('^' + AREA + '(\\d{7})$'));
  if (m && m[1][0] !== '4') return '549' + AREA.slice(1) + m[1];
  return '';
}
const R = {
  'Ropa': [
    ['UVHAA La Rioja', 'Buenos Aires 328', '', 'uvhaalarioja_', 52700],
    ['Mandarina Showroom', '', '03804844160', 'manda_rina_showroom', 27500, '5493804844160'],
    ['IMAN', 'Av. San Nicolás de Bari 36', '03804430441', 'imanpelagio', 4076, '543804138353'],
    ['SWLaR Shopp Work', 'Adolfo E. Dávila', '03804207151'],
    ['Abril Indumentaria de Moda', 'Remedios de Escalada 1008', '03804850240', 'abril.larioja', 33500, '5493804850240', 'abrillarioja.empretienda.com.ar'],
    ['Oeste Mix', 'Av. Santa Rosa 1900', '03804356776', 'oestemixlr', 26500],
    ['Rush Boutique', 'Av. Leandro N. Alem 24', '03804675534', 'rush_la_rioja', 1297],
    ['Importados La Rioja', 'Buenos Aires 287', '03804417717', 'lariojaimportados', 7700],
    ['Anguely', 'Av. Ramírez de Velazco', '03804989459', 'anguely__', 10900],
    ['Combo La Rioja', 'Buenos Aires 70', ''],
    ['Simona', '', '', 'simona.lr', 18100, '5493804232550'],
    ['Cosa De Chicos', 'San Martín 20', '0380154641606', 'cosa.de.chicos', 3291],
    ['Caramelo Boutique', 'Av. San Nicolás de Bari 69', '', 'caramelo.larioja', 1016],
    ['Únicamente Talles Especiales', 'San Martín 198', '03804460759'],
    ['Everlis', 'Av. Artigas y Laprida', '03804342663', 'everlislarioja', 6739, '543804859686', 'everlis2.mitiendanube.com'],
    ['Bangkok Tienda', 'Pelagio B. Luna 425', '', 'tiendabangkok', 75, '5493804323413'],
    ['Guapo Trajes', 'Santiago del Estero 83', '0380154627514', 'guapotrajes', 6290, '', 'guapotrajes.lovable.app'],
    ['Pagus Uniformes', 'Av. Yacampis 1781', '03804356407', 'pagus_uniformes', 952],
    ['Glamour', 'Rivadavia 506', '03804581780', 'glamour.larioja', 4566, '', 'glamourlarioja.mitiendanube.com'],
    ['Amber Indumentaria', 'Av. Laprida 410', ''],
    ['Arizona', 'Av. San Nicolás de Bari 68', '0380154505313', 'arizona_lr', 4363],
    ['India La Rioja', 'Av. San Nicolás de Bari 65', '03804324723', 'india.larioja', 4077, '5493804324723'],
    ['Wonder LR', 'Rivadavia 399', '', 'wonderlr', 7596, '5493804891555'],
    ['Legacy La Rioja', 'Peatonal 9 de Julio 71', '03804614264', 'legacy.la.rioja', 1548, '5493804614264'],
    ['Woman By Stylo', 'Peatonal 9 de Julio 71', '03804649641', 'woman.larioja', 3663, '5493804614264'],
    ['Stylo La Rioja', '', '', 'stylolarioja', 3436, '5493804614266'],
    ['Reyes y Reynas', 'Dalmacio Vélez Sársfield', '03804435866', 'reyesyreinas.lr', 2690, '5493804843634'],
    ['KOI Indumentaria', 'El Chacho', '', 'koi.indumentarialr', 7167, '543804120269'],
    ['Renatta', 'Abel Bazán y Bustos 540', '03804568856'],
    ['Piink La Rioja', 'Italia 99', '03804784430', 'piink.larioja', 24500, '', 'piinklarioja.com.ar'],
    ['Serena Diseño', 'Av. Facundo Quiroga 737', '03804853816', 'serena.larioja', 410],
    ['Donna Donna', 'Pelagio B. Luna 440', ''],
    ['Valina', '1 de Marzo 470', '03805062020', 'valina.larioja', 2725],
    ['Passage Showroom', 'Castro Barros 1381', '03804541377', 'passageshowroom', 13400, '', 'passage.mitiendanube.com'],
    ['Los Andes Sport', 'Av. San Nicolás de Bari 42', ''],
    ['Casual Shop', 'Abel Bazán y Bustos 543', '0380154680015', 'casual.shop20', 9559, '5493804314848'],
    ['Touch La Rioja', 'Apóstol Santiago El Menor', '03804228783', 'touch.larioja', 0],
    ['Alma Mía', 'Av. Monseñor Angelelli', '03804203762'],
    ['AF La Rioja', 'Abel Bazán y Bustos', '', 'aflarioja10', 14700],
    ['Cheeky La Rioja', '', '', 'cheeky_larioja', 2924, '543825672240'],
    ['Melodrama La Rioja', '', '', 'melodrama.lr', 2152, '5493804282424'],
    ['Brisas Indumentaria Deportiva', 'Pedro Fonteñez 46', '03804249263'],
    ['Vintage Feria Americana', 'Rivadavia', '03804350784'],
    ['El Troyano Pilchas Gauchas', 'Abel Bazán y Bustos', '03804346523'],
    ['Tu y Yo Lencería', 'Pje. 321 541', ''],
  ],
  'Informática': [
    ['SOLUTEC', 'Pje. Farud, Raúl Sufan 72', '03804785508', 'solutec.lr', 14600, '', 'solutecpc.com.ar'],
    ['Maxtech Informática', 'Güemes 230', '0380154528518', 'maxtech_lr', 860, '', 'maxtechsrl.com.ar'],
    ['Dr. PC', 'Benjamín de la Vega 55', '03804465153'],
    ['SUMAX Soluciones Informáticas', 'Rivadavia 479', '0380154805173', 'sumaxlr', 944, '543804805173', 'sumaxlr.com.ar'],
    ['Tecno Insumos', 'Cap. Giachino 1847', '03804532501'],
    ['MODEx', 'Abel Bazán y Bustos 600', '03804353826', 'modex.lr', 2709, '', 'modex.com.ar'],
    ['Computación e Informática', 'Agustín Bosetti', '03804952806'],
    ['Sara Insumos Centro', '25 de Mayo 74', '03804988388', 'insumos.sara', 60],
    ['Sara Informática', 'Av. Carlos Saúl Menem', '03518135470', '', 0, '', 'sara-informatica.com'],
    ['Lógica Computacional', 'Portal del San Nicolás', '03804917902', 'logica_computacional', 0, '', 'logicacomputacional.com'],
    ['SC Soluciones Informáticas', 'Base Primavera 17', '03804656400'],
    ['Sinapsys Informática', '', '', 'informatica.sinapsis', 731],
    ['Electro Power Bytes', '', '', 'electro_bytes_', 134],
    ['DEAPC Gaming', '', '', 'deapcgaming', 177],
    ['ZS Tecnology', '', '', 'zstecnology', 1210],
  ],
  'Insumos de barbería': [
    ['Bertoldi Perfumería Profesional', 'San Martín 150', '03804331885'],
    ['RenovePro', 'España esq. Milán', '03804852543', 'renovepro', 1788, '5493804852543', 'renovepro.com.ar'],
    ['PB Insumos de Barbería y Peluquería', 'Av. Ramírez de Velazco', '03804175227', 'pbinsumos.lr', 446, '5493804175227', 'pbinsumos.carrd.co'],
    ['SH Distribuidora', '13 de Julio', '03804558022', 'sh.peluqueria', 1751],
    ['LR Insumos', '', '03804629299', 'lrinsumoss', 5812, '5493804137969', 'lrinsumos.dongestion.com'],
    ['DG Distribuidora', '', '', 'dgdistribuidoralr', 7418, '5493804641320', 'distribuidoradgonline.com'],
    ['Distribuidora Tonos', '', '', 'perfumeriatonos', 13500, '', 'tonosperfumeria.com'],
    ['Miguel Delgado Tendencias y Estilos', 'Mora Blanca 29', '03804957824'],
  ],
  'Vinoteca': [
    ['Racimo Tienda de Vinos', 'Av. Los Caudillos', '03804383314', 'racimo.lr', 1613],
    ['Lahaus Drinks Vinoteca', 'Av. Ángel Vicente Peñaloza', '03804318430', 'lahaus.drinks', 0],
    ['El Sendero', 'Apóstol San Marcos 1299', '03804387639', 'sendero.drink', 8810, '5493804387639'],
    ['Sisters Drink', 'San Román 1193', '03804730373', 'sister.drinks', 5073, '', 'sisterdrinks.com'],
    ['Vinoteca y Regionales', 'Copiapó 328', '03804799979'],
    ['Vinoteca Rivadavia', 'Rivadavia 743', ''],
    ['Vinoteca Nortegrande LR', '', '03804339851', 'vinotecanortegrande', 591],
    ['La Vasija', '', '', 'lavasijalr', 6306, '543804556204'],
    ['Argentum Casa de Vinos', '', '', 'argentum.casadevinos', 443, '', 'argentum.tiendadepuntos.com'],
    ['Su Vinería Regionales', '', '', 'regionartelr', 567, '5493804353809'],
    ['Tijuana Grow & Drinks', '', '', 'tijuanagrowshop.lr', 1848, '543804226291'],
  ],
  'Librería': [
    ['Papelar Castagno', 'Pelagio B. Luna 329', '03804354502', 'papelarcastagno', 2025, '5493804644749', 'tiendapapelarcastagno.mitiendanube.com'],
    ['Librería Piedra Papel Tijera', 'Av. Ortiz de Ocampo', '03804701208', 'libreria_piedra_papel_tijera_', 7477, '5493804701208'],
    ['Librería Favaloro', 'Virgen de Itatí 612', '03804781629'],
    ['Librería Santy', 'Los Gladiolos', '03804875401'],
    ["Librería L'Angolo", 'C. Aztecas 100', '4432514'],
    ['Librería Blancas Palomitas', 'Gaucho Rivero 1999', '03804122296'],
    ['Casa Piti', 'Abel Bazán y Bustos 565', '03804424051', 'casapiti', 7699, '5493804692196'],
    ['Librería C&V', 'Cristóbal Colón 9085', '03804562346'],
    ['Librería Pía', '', '03804853343'],
    ['Ciudades Invisibles', 'Italia 717', '03804689793', 'invisiblesciudades', 1830],
    ['Librería Mary', 'Paso de los Patos 4055', '03804342196'],
    ['Librería Natt', '', '03804952023'],
    ['Librería Panamericano', 'Puerto Rico 135', '03804536289'],
    ['Librería Colores', 'Av. Santa Rosa 805', '03804588899'],
    ['Librería Cuenca del Sol', 'Olta 33', '03804781991'],
    ['Librería Belgrano', 'Belgrano 410', '03804557882', 'libreria_belgrano.0', 502],
    ['La Gabbia Librería', 'Bulnes', '03804853261'],
    ['Ebenezer Librería', 'José Córdoba 850', '03804686355'],
    ['Acrópolis Libros y Revistas', '9 de Julio 133', '03804743637', 'acropolislibrosy', 754, '', 'acropolislibros.empretienda.com.ar'],
    ['Librería Lápiz & Papel', 'Cardón', '03804360856'],
    ['Librería Saavedra', 'San Martín 50', '03804427662', 'libreriasaavedra', 2257, '5493804220376', 'saavedrasiempreconvos2.mitiendanube.com'],
    ['Zona Norte Librería', 'Islas Decepción 1051', '03804591334'],
    ['Tutti Librería Regalería', 'Av. Santa Rosa 2345', '03804627656', 'tuttilarioja', 158],
    ['Mi Mundo Mágico 2', 'Av. San Nicolás de Bari', '03804435311'],
    ['La Casa del Escolar', 'Pelagio B. Luna 700', '03804592240', 'lacasadelescolarlarioja', 434],
    ['Librería Arias', 'Bulnes y España', '03804505150', 'libreriaarias', 5076, '5493804505150', 'libreriaarias.com'],
    ['Librería Técnica Croquis', 'Adolfo E. Dávila 370', '03804540473', 'libreriatecnicacroquis', 1128],
    ['Librería Julieta', 'Las Vicuñas', '03804112403'],
    ['Librería Sueños Mágicos', 'Calle 1 9061', '03804311338'],
    ['Librería Mis 3 Amores', 'Roberto Payró 433', '03804142304'],
    ['Rey Sol Librería', 'Fray Justo Sta. María de Oro', '03804763707', 'reysol.libreria', 733, '5493804763707'],
    ['Librería Angelelli', 'Av. Monseñor Angelelli', '03804529880'],
    ['Librería El Cardón 2', 'Ramón Carrillo 1120', '03804228155'],
    ['Librería Cyber Connexion', 'Berutti 1231', '03804675703'],
    ['Marlogui', 'Av. San Francisco 245', '03804957822'],
    ['Librería y Regalería Victoria', 'Pucará 2029', '03805002627'],
    ['Azeroth Comic Store', '25 de Mayo 70', '', 'azeroth.comicstore', 3180, '', 'azerothcomicstore.shop'],
    ['Rayuela Libros', '', '', 'rayuelalibros', 7176],
    ['Rizoma Librería', '', '', 'rizoma_libreria', 4648, '', 'rizomalibreria.empretienda.com.ar'],
    ['Librería El Chacho', '', '', 'libreria_elchacho', 230, '5493804147317'],
    ['RyR Libros', '', '', 'ryrlibros_', 2570, '5493804531769'],
    ['Librería Colibrí', '', '', 'libreria_colibri_', 929],
  ],
};
const arch = { 'Ropa': 'ropa', 'Informática': 'informatica', 'Insumos de barbería': 'barberia', 'Vinoteca': 'vinoteca', 'Librería': 'libreria' };
for (const [rubro, filas] of Object.entries(R)) {
  const out = filas.map(([n, d, t, ig, s, wa, web]) => {
    const o = { provincia: 'La Rioja', rubro, nombreLocal: n, ubicacion: d ? `${d}, ${C}` : C };
    if (ig) { o.instagram = '@' + ig; if (s) o.seguidores = s; }
    const w = wa || waDe(t); if (w) o.whatsapp = w;
    if (t) o.telefono = fmt(t);
    if (web) o.web = web;
    o.tieneWeb = !!web;
    return o;
  });
  fs.writeFileSync(`${__dirname}/larioja-${arch[rubro]}.json`, JSON.stringify(out, null, 1));
  console.log(rubro, out.length);
}
