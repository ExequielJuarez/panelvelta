// Genera neuquen-*.json. Fila: [nombre, dirección, teléfono Maps, instagram, seguidores, whatsapp, web]
const fs = require('fs');
const C = 'Neuquén';
const AREA = '0299';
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
    ['Bell\'s Megastore', 'Av. Coronel Olascoaga', '02994091792', 'bellspatagonia', 5328, '5492994091792'],
    ['Timark', 'Galería Paseo del Sol', '02995297722', '', 0, '', 'timark.com.ar'],
    ['Don Juan Neuquén Clothing', 'Buenos Aires 211', ''],
    ['La Tienda de Martula', 'Bv. 25 de Mayo 114', '', 'la_tienda_de_martula', 16800],
    ['Vandiditos Nqn', 'Leguizamón Onesimo 546', '02996087170', '', 0, '', 'vandiditosnqn.empretienda.com.ar'],
    ['Caterina Store', 'Almte. Brown 290', '02996113080'],
    ['Amado Indumentaria', 'Bartolomé Mitre 345', '', '', 0, '', 'amado6.mitiendanube.com'],
    ['Sastrería Sebastián C', 'Monseñor de Andrea 48', '02995197007', '', 0, '', 'linkbio.co/sastreriasebastianc'],
    ['Regular Fit La Vaquería', 'Juan B. Alberdi', '02994483186', 'regularfit.ar', 5507],
    ['MG Indumentaria', 'Perito Moreno 142', '02996216872'],
    ['Joe Elegante Sport', 'Buenos Aires 280', '02994097585', '', 0, '', 'joeelegantesport.mitiendanube.com'],
    ['Nox Patagonia', 'Julio A. Roca 4', '02994480958'],
    ['On Fly', 'Río Negro 233', '02995956645'],
    ['Max Informal', 'Perito Moreno 130', '02994479836', '', 0, '', 'maxinformal.com.ar'],
    ['Motoindumentaria', 'Chile 12', '02994557384'],
    ['Castellanas', 'Ministro Amancio Alcorta', '02996150547', '', 0, '', 'castellanas.com.ar'],
    ['El Rincón de Margot', 'Formosa 958', '02995065678'],
    ['Strategos Neuquén', 'Islas Malvinas 505', '02995740082', '', 0, '', 'strategosindumentaria.com'],
    ['Bombonetas Mayorista', 'Sarmiento 524', '02995276127', 'bombonetas_mayorista', 5750, '5492995276127'],
    ['Ofna Plus Size', 'Ministro Amancio Alcorta', '02994484395', 'ofna_nqn', 11000, '5492994021393'],
    ['Tienda de Bebés', 'Perito Moreno 350', '02995888354', 'tiendadebebesnqn', 3975, '5492995888354'],
    ['Unelen', 'Perito Moreno 12', '02996034310', '', 0, '', 'unelen.com.ar'],
    ['Océano Virgen', 'Jujuy 224', '0299155098155'],
    ['F3 Hombre', 'Perito Moreno 146', '02994476787'],
    ['Le Paradise Rockería', 'Perito Moreno 166', '02996343470'],
    ['Adhara Vestidos de Fiesta', 'Julio A. Roca 1', '0299154186897', '', 0, '', 'adharanqn.com.ar'],
    ['Sólido NQN', 'Perito Moreno 98', '02994420707'],
    ['Puebla Style', 'Buenos Aires 275', '02996051421', '', 0, '', 'pueblastyle.mitiendanube.com'],
    ['Step Indumentaria Deportiva', 'Centro Este', '02994425539'],
    ['Reed Sport', 'Gral. Fotheringham 2', '02994428033'],
  ],
  'Informática': [
    ['Maxx Informática', 'Gral. Conrado Villegas', '0299155248929', '', 0, '', 'maxxinformatica.com.ar'],
    ['Compurey Computación', 'Rivadavia 286', '02994473630', '', 0, '', 'compurey.com.ar'],
    ['Notebooks Neuquén', 'Diag. 9 de Julio 98', '02995853500', '', 0, '', 'notebooksneuquen.com'],
    ['Estudio Uno Computación', 'Perito Moreno 255', '02995850700'],
    ['Más Tecnología', 'La Pampa 664', '02995939678', '', 0, '', 'mastecnologia.com.ar'],
    ['Compuneuquén', 'Gdor. Elordi 80', '02994486441', '', 0, '', 'compuneuquen.com.ar'],
    ['Solari Computación', 'Juan B. Justo 864', '02996308921', '', 0, '', 'solaricomputacion.com.ar'],
    ['Alienbox', 'Gral. Belgrano', '02995348254', '', 0, '', 'alienbox.com.ar'],
    ['Real Color Neuquén', 'Gral. Belgrano', '02994420523'],
    ['iTec Mayorista de Tecnología', 'Juan Julián Lastra 152', '02995520652', '', 0, '', 'ingenieriaitec.com.ar'],
    ['C.A.S Computación', 'Juan B. Alberdi', '02994081444'],
    ['Cartuchos', 'Sgto. Cabral 626', '02994482801'],
    ['Netsis Servicios Informáticos', 'Hipólito Yrigoyen 222', ''],
    ['Electrotics', 'Islas Malvinas 730', '02996303086', '', 0, '', 'electrotics.com.ar'],
    ['Punto TECH', 'Gral. Belgrano', '02996831465', '', 0, '', 'puntotechnqn.com.ar'],
    ['Puntoexe', 'La Rioja 307', '02995317906', 'puntoexenqn', 1330, '', 'linktr.ee/puntoexe'],
    ['SIK Computación y Celulares', 'Dr. David Abraham 1896', '02996237270'],
    ['Ecoprint', 'Bouquet Roldán 70', '02995746828'],
    ['La Casa del Cartucho', 'Ministro Amancio Alcorta', '02994470909', '', 0, '', 'casadelcartucho.com.ar'],
    ['Sumintech Neuquén', 'Sarmiento 1131', '02996356102', '', 0, '', 'sumintech.com.ar'],
    ['CBS Computación', 'Gral. Belgrano', '02994430328'],
    ['Electro-TV', 'Teniente Ibáñez 680', '02994664228', '', 0, '', 'electro-tv.com'],
    ['Daroprint', 'Tierra del Fuego 207', '02994429547'],
  ],
  'Insumos de barbería': [
    ['Atelier del Peinador', 'Dr. Teodoro L. Planas', '02994425134', '', 0, '', 'atelierdelpeinador.com.ar'],
    ['Rubén Morado Distribuciones', 'Gatica 675', '02994487512', '', 0, '', 'rubenmorado.com'],
    ['Rubén Morado Centro', 'Corrientes 262', '02995061243'],
    ['Distribuidora Eternity', 'Eugenio Perticone 189', '02993281297', '', 0, '', 'distribuidoraeternity.com.ar'],
    ['Kaiser', 'Gral. Belgrano', '02994625747'],
    ['Perfumerías Malú', 'Zona Centro', '02996018015'],
    ['Peluquería y Distribuidora Alto Godoy', 'Barrio Alto Godoy', '02995496031'],
    ['El Almacén del Pelo', 'Av. Dr. Ramón 439', ''],
    ['Sweet Nails Insumos', 'Neuquén', '02995049843', '', 0, '', 'sweetnails-nqn.com'],
    ['Distribuidora M&M', 'Gral. Belgrano', '02996091327', '', 0, '', 'mymneuquen.com.ar'],
    ['VG Integral Beauty', 'Miguel Muñoz 440', '02994687085'],
  ],
  'Vinoteca': [
    ['Triana la Vinoteca', 'Córdoba 370', '02995837682', '', 0, '', 'trianalavinoteca.com.ar'],
    ['Portento Vinoteca', 'Av. Argentina 810', '02995573589', 'portentoneuquen', 9760, '', 'linktr.ee/portentovinotecanqn'],
    ['Casa León Wines', 'Alderete 1607', '0299156059647', 'casaleon.wines', 8125, '5492996059647'],
    ['Vinoteca El Lagar', 'Ángel Edelman 35', '02995834052', '', 0, '', 'ellagarwineshop.com.ar'],
    ['Vinoteca La Masía', 'Dr. Luis F. Leloir', '02996263593', '', 0, '', 'lamasiavinoteca.com'],
    ['Quercus Almacén de Bebidas', 'Choique', '0299155164527'],
    ['Vino a Tu Casa', 'Santa Fe 342', '02994584700'],
    ['La Estación Vinoteca Boutique', 'Collón Curá 414', '02995055180', 'laestacion.vinoteca', 3038, '5492995055180'],
    ['Almacén de Vinos Jorge Orte', 'Gral. Belgrano', '02995047753', 'almacendevinosjorgeorte', 489],
    ['657 Cervezas Almacén de Bebidas', 'Las Flores 657', '02994388267'],
    ['Vinancio Winery Lab', 'La Rioja 1007', '02996748881'],
    ['Álamo Vinos y Delicatessen', 'San Martín 978', '02996583810'],
    ['Qué Pinta Hoy', 'Libertad 214', '02994636476', 'quepintahoy.nqn', 322, '5492994636476'],
    ['Bouquet de Rêves', 'Carlos H. Rodríguez 27', '02994488444'],
    ['Wenery', 'Juan Julián Lastra 240', ''],
  ],
  'Librería': [
    ['Envacenter Papelera y Librería', 'Ministro Amancio Alcorta', '02994434837'],
    ['Librería Comercial La Copiadora', 'Buenos Aires 286', '02995858179'],
    ['Librería Office Red', 'Av. Argentina 880', '02996567070', 'libreriaofficered', 67500, '', 'officered.com.ar'],
    ['Las Bardas Librería', 'Gral. Belgrano', '02993240464', '', 0, '', 'tienda.librerialasbardas.com'],
    ['Papelera Neuquén', 'Ministro Amancio Alcorta', '02994431773', 'papeleraneuquen', 14800],
    ['Librería ABC', 'Corrientes 245', '0299154688008', '', 0, '', 'abclibreria.com.ar'],
    ['Librería Platerito', 'Rivadavia 555', '02994430367', '', 0, '', 'platerito.com.ar'],
    ['Librería y Papelería Din Don', 'Almte. Brown 20', '02995525538', 'dindon.libreria', 1634],
    ['Lysa Librería Comercial', 'Gral. Fotheringham 208', '02994735388'],
    ['Librería Garabatos', 'Salta 93', '02995920555', 'garabatosnqn', 501, '5492995920555'],
    ['Librería Sigma', 'Gdor. Anaya 556', '02995189195'],
    ['Librería El Quijote', 'Sarmiento 751', '02995484510'],
    ['Librería El Trébol', 'Bouquet Roldán 119', '02996565500'],
    ['Papelera Amorosi', 'San Martín 3087', '0299156129190', 'papelera_amorosi', 3704, '5492996129190'],
    ['La Papelera', 'Bartolomé Mitre 837', '02994432429', '', 0, '', 'lapapelera837.com.ar'],
    ['El Anticuario Libros', 'San Martín 45', '02996561008', 'anticuariolibrosnqn', 8114],
    ['Koala Lo Tiene', 'Bartolomé Mitre 678', '02995093911'],
    ['Papelera Comercial', 'San Martín 1065', '0299155062319'],
    ['Impresiones Neuquén Color y Letra', 'La Pampa 647', '02994713447', 'coloryletra_nqn', 360],
    ['Cheyla Librería y Papelería', 'Saturnino Torres 99', ''],
  ],
};
const arch = { 'Ropa': 'ropa', 'Informática': 'informatica', 'Insumos de barbería': 'barberia', 'Vinoteca': 'vinoteca', 'Librería': 'libreria' };
for (const [rubro, filas] of Object.entries(R)) {
  const out = filas.map(([n, d, t, ig, s, wa, web]) => {
    const o = { provincia: 'Neuquén', rubro, nombreLocal: n, ubicacion: d ? `${d}, ${C}` : C };
    if (ig) { o.instagram = '@' + ig; if (s) o.seguidores = s; }
    const w = wa || waDe(t); if (w) o.whatsapp = w;
    if (t) o.telefono = fmt(t);
    if (web) o.web = web;
    o.tieneWeb = !!web;
    return o;
  });
  fs.writeFileSync(`${__dirname}/neuquen-${arch[rubro]}.json`, JSON.stringify(out, null, 1));
  console.log(rubro, out.length);
}
