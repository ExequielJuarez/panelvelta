// Genera buenosaires-*.json. Fila: [nombre, dirección, teléfono Maps, instagram, seguidores, whatsapp, web]
const fs = require('fs');
const C = 'La Plata';
const AREA = '0221';
function fmt(t) {
  t = (t || '').replace(/\D/g, '');
  if (!t) return '';
  if (t.startsWith(AREA + '15')) t = AREA + t.slice(6);
  if (/^4\d{6}$/.test(t)) t = AREA + t;
  const m = t.match(/^(0\d{3})(\d{3})(\d{4})$/);
  return m ? `${m[1]} ${m[2]}-${m[3]}` : t;
}
function waDe(t) { // 0221 + número que no empieza con 4 => celular
  t = (t || '').replace(/\D/g, '');
  if (t.startsWith(AREA + '15')) return '549' + AREA.slice(1) + t.slice(6);
  const m = t.match(new RegExp('^' + AREA + '(\\d{7})$'));
  if (m && m[1][0] !== '4') return '549' + AREA.slice(1) + m[1];
  return '';
}
const R = {
  'Ropa': [
    ['Que Bárbara', 'La Plata', '02215341881', '', 0, '', 'quebarbara.com.ar'],
    ['Luxo La Plata', 'C. 49 711', '01168093183', '', 0, '5491168093183', 'luxo.com.ar'],
    ['Pamplona La Plata', 'Av. 7 88', '02215634200', '', 0, '', 'pamplonaindumentaria.mitiendanube.com'],
    ['Vancouver La Plata', 'C. 8 859', '01162282126', 'vancouver_la_plata', 5967, '5491162282126'],
    ['Maneki Neko Indumentaria', 'Calle 8 1100 esq. 55', '02216055470'],
    ['Ventas Varela', 'C. 2 600', '02213573200'],
    ['Beula', 'C. 12 1233', ''],
    ['MuaA La Plata', 'Calle 9 814', '02214824958'],
    ['Peras del Olmo', 'Calle 49 717', '02213602828', '', 0, '', 'linktr.ee/PerasdelOlmo'],
    ['Vicent Hombres', 'C. 48 760', '02214830085'],
    ['Apparel Hombres', 'C. 48 660', '02216693262', '', 0, '', 'apparelhombres.com.ar'],
    ['Miwok', 'C. 55 702', '02214896239', '', 0, '', 'miwok.com.ar'],
    ['Le Utthe', 'C. 49 686', '', '', 0, '', 'leutthe.com'],
    ['Ambos Oh La Plata', 'C. 41 649', '02214221564'],
    ['Aurelius', 'C. 10 778', '02214253411', '', 0, '', 'aurelius.com.ar'],
    ['Rome Indumentaria', 'C. 14 305', '02216805025', '', 0, '', 'romeindumentaria.com.ar'],
    ['Meró', 'C. 42 703', '', '', 0, '', 'merostore.com.ar'],
    ['Kritzia Talles Grandes', 'Galería Panamericana', '02215238737', '', 0, '', 'kritzia.com.ar'],
    ['Rohana Indumentaria', 'C. 9 702', ''],
    ['Toska Jeans La Plata', 'C. 12 1155', ''],
    ['Errebé Basics La Plata', 'C. 47 734', '02212234490', '', 0, '', 'errebebasics.com.ar'],
    ['Medusa Indumentaria', 'C. 12 1143', '02214597447', '', 0, '', 'medusa.com.ar'],
  ],
  'Informática': [
    ['Digital Market', 'Av. 72 1464', '02215079662', '', 0, '', 'digitalmarket.com.ar'],
    ['IDM Informática', 'C. 30 506', '02216555279', '', 0, '', 'idminformatica.com.ar'],
    ['PCStore Computación', 'C. 46 683', '01167298027', '', 0, '5491167298027', 'pcstorecomputacion.com.ar'],
    ['RES Informática', 'C. 529 3603', '02213584400', '', 0, '', 'resinformatica.com.ar'],
    ['I-Computación', 'Diag. 80 752', '02214772501', '', 0, '', 'icomputacion.com'],
    ['Otecno Informática', 'C. 43 872', '02216956680', '', 0, '', 'otecno.com.ar'],
    ['The Way Computación', 'Av. 7 1101', '02214974399'],
    ['Silicon Informática', 'C. 48 971', '02216067454', 'silicon.informatica', 3144],
    ['La Plata Computación', 'Av. 60 1362', '02213534713', '', 0, '', 'laplatacomputacion.com.ar'],
    ['CompuDoce', 'C. 12 esq. 60', '02216370935'],
    ['Tecno Gamer', 'Diag. 80 695', '02216567121'],
    ['Repara tu PC', 'Calle 55', '02213081985', '', 0, '', 'reparatupc.com.ar'],
    ['IMEI Computación', 'Av. 13 18', '02215590622', '', 0, '', 'imeicomputacion.com.ar'],
    ['SPE La Plata Computación', 'C. 26 1850', '02214003315', '', 0, '', 'spelaplata.mitiendanube.com'],
    ['Athari Digital', 'C. 12 1489', '02216404897', 'atharidigitallaplata', 7084],
    ['Info-Indexarte Informática', 'Av. 60 440', '02215388051'],
    ['La Plata Cells', 'Calle 13 723', '02216963649', '', 0, '', 'laplatacells.com.ar'],
    ['Cell Play', 'Diag. 74 1385', '02214829502', '', 0, '', 'cellplay.com.ar'],
    ['SZ Miners', 'Calle 13 99', '0221155071994', 'szminers', 802],
    ['The Site', 'C. 11 78', '02214233071', '', 0, '', 'thesite.com.ar'],
    ['Inext Distribuidor Informático', 'Calle 12 y Av. 51', '02213634352', '', 0, '', 'inext.com.ar'],
    ['Alayian Hnos.', 'C. 12 1470', '02212337092', '', 0, '', 'alayian.com.ar'],
    ['Megadat Informática', 'Calle 63 1563', '0221153143794', '', 0, '', 'megadat.com.ar'],
    ['Tienda Capital', 'Calle 44 1760', '02213996326', '', 0, '', 'tiendacapital.com.ar'],
    ['Intergames', '', '02215120608'],
  ],
  'Insumos de barbería': [
    ['Miro Art de Peluquería', 'Calle 54 y 31', '02214575637', '', 0, '', 'artpeluqueria54y31.com.ar'],
    ['Difubell', 'C. 68 402', '02214836868', '', 0, '', 'difubell.com.ar'],
    ['CH Insumos', '', '', 'ch.insumoss', 456],
    ['El Zeuz del Peinador', 'Calle 120 2170', '02215691470'],
    ['La Casa del Barbero', 'C. 75 535', '02215471590', '', 0, '5492215471590'],
    ['Mundo Nails Insumos', 'C. 54 619', '02216400263'],
    ['Las Margaritas', 'C. 58 838', '02216068422', '', 0, '', 'lasmargaritas.com.ar'],
    ['Tienda de Skincare Cossmika', 'C. 37 1657', '0221153529511', '', 0, '', 'cossmikacosmiatra.mitiendanube.com'],
    ['Cloe Cosmética', 'C. 9 180', '02212223861', '', 0, '', 'cloecosmetica.com.ar'],
    ['Idraet Professional Beauty La Plata', 'C. 9 827', '02213036541', '', 0, '', 'laplata.idraetbeautyshop.com'],
    ['Halcon Supplies', 'Galería Sagitario', '0221154386451', '', 0, '', 'halconsupplies.com.ar'],
    ['Insumos Black', 'C. 3 737', '02214003563', '', 0, '', 'insumosblack2020.empretienda.com'],
    ['Perfumería Cristal', 'Diag. 73 2687', '02213522086'],
    ['Centro SBZ La Plata', 'C. 3 732', '0221156235949', '', 0, '', 'centrosbz.com'],
    ['Artículos de Peluquería D61', 'Av. 137 1617', '02215794232', '', 0, '', 'distribuidora61ok.com.ar'],
  ],
  'Vinoteca': [
    ['Casa Dionisio', 'La Plata', '02214276400', '', 0, '', 'tienda.dionisioonline.com.ar'],
    ['Vinoteca El Viejo Bodegón', 'Diag. 75 569', '02214573979', 'vinotecaelviejobodegon', 1642],
    ['Mercado del Vino', 'La Plata', '02213523642'],
    ['Primera Junta Tienda de Vinos', 'Diag. 74 1981', '02213635577', 'primerajuntaoficial', 26300, '', 'primerajunta.com.ar'],
    ['Su Bodega', 'C. 9 605', '02214286366'],
    ['El Bodegón del Medio', 'Diag. 73 2630', '02215633939'],
    ['Casa Tomada Wine House', 'C. 11 569', '02215631358', '', 0, '', 'casatomada.com.ar'],
    ['El Mercadito', 'Av. 19 711', '', 'elmercadito56', 26100, '5492213504444'],
    ['Distribuidora de Bebidas Il Zago', 'Av. 31 530', '02215901999', 'ilzago_', 6035],
    ['Vino Rojo / Red Wine', '', '02215081308', 'vinorojo.redwine', 3113],
    ['Galpón de Vinos', 'Diag. 74 2472', '02213527606', 'galpondevinoslp', 3421, '5492216009363'],
    ['La Kiosca Tienda de Bebidas', 'Av. 7 1268', '02215088486', 'lakioscaok', 19000],
    ['Cava Vrava', 'C. 6 257', '02216187855'],
    ['Vinoteca El Decanter', 'Diag. 76 107', '02216124838'],
    ['Vinos Galán', 'C. 45 1377', '02214798456', '', 0, '', 'bodegagalan.com.ar'],
    ['Vinoteca Assemblage', 'Calle 10 1312', '02214211400'],
    ['Ennio Tierra de Vinos', 'Diag. 73 2183', '02216177323'],
    ['Wine Bar Concreto', 'C. 58 1189', '02214942767'],
    ['Vesper Bebidas Espirituosas', 'Calle 12 1056', '', 'vesperbebidas', 1422],
    ['Vikinga Almacén de Bebidas', '7 y 73', '02216827031', 'vikinga.bebidas', 4389, '5492216827031'],
    ['Búnker Refugio de Sabores', 'C. 5 759', '02216499914', '', 0, '', 'bunkerplatense.com'],
    ['Pámpano\'s Wine', 'C. 65 637', '02212003178', 'pampanoswine.vinoteca', 3862, '5492212003178', 'pampanoswine.com.ar'],
    ['Vinoteca 45', 'Av. 60 1907', ''],
    ['Vinoteca Corchos', 'C. 48 892', '02214976413', 'vinotecacorchos', 4144, '542214976413'],
    ['Dulcinée', 'C. 5 888', '02214231565', '', 0, '', 'dulcineelaplata.com'],
    ['Cultores del Vino', 'Av. 60 492', '02214246568'],
    ['Ría Vinoteca', 'Av. 13 282', '', 'vinoteca_ria', 4742],
    ['Alma de los Andes', 'Av. 44 1585', '01150210342', '', 0, '', 'almadelosandes.com.ar'],
  ],
  'Librería': [
    ['Librería Imperio', 'C. 21 286', '02214247409'],
    ['Papelería San Martín', 'Av. 7 1423', '02214822283', 'papeleriasanmartin__', 2478, '5492214089968'],
    ['Librería Papel Tec', 'Av. 7 1135', '02215315366', '', 0, '', 'papeltec.com.ar'],
    ['Librería Arte & Color', '', '02215279107'],
    ['La Papelera', '', '02215594384'],
    ['Librería F&F', 'Av. 7 29', '02216266924'],
    ['Librería Glaxara', '', '02214633147', 'libreria_glaxara', 2210, '542214633147'],
    ['Librería Punto', 'C. 45 549', '02213573154', 'puntolibreria', 3812, '5492216754185'],
    ['Librería Casa Cavalletti', 'Av. 7 711', '02214211247'],
    ['Librería El Principito', 'Calle 2 260 Tolosa', '02214202002', 'elprincipitotolosa', 2508],
    ['Librería Clips', 'C. 68 850', '02214518588', '', 0, '', 'clipslibreria.com.ar'],
    ['Pen Draw', 'Plaza Hipólito Yrigoyen', '02215961822', '', 0, '', 'pendraw.com.ar'],
    ['Batik Librería y Papelería', 'Av. 7 1178', '02214836412', '', 0, '', 'batik.com.ar'],
    ['Sumar Mayorista', 'C. 27 221', '0221155993370', '', 0, '', 'sumarmayorista.com.ar'],
    ['DH Librería', 'Calle 118 1654', '0221155053326'],
    ['Librería Los Alerces', 'Av. 44 2071', '02216816189', '', 0, '', 'losalerces.com.ar'],
    ['Polibol', 'Av. 44 369', '02214248720', '', 0, '', 'polibol.com.ar'],
    ['Librería Garabato', 'Av. 13 424', '02214220840', '', 0, '', 'libreriagarabato.com.ar'],
    ['Librería Gafi', 'Calle 48 539', '02214942310'],
    ['El Faro', 'Av. 13 535', '02214236095'],
    ['Cropapel', 'C. 6 1649', '02216632037'],
    ['Papel Plat', 'C. 70 612', '02214000365'],
    ['La Nave', 'Av. 44 1599', '02215034653'],
    ['Librería Estrada', '', '0221153507268'],
    ['Trazados Librería', '', '02216780883'],
    ['Bael Librería y Regalería', 'Av. 38 22', '02213144509', 'baellibreriayregaleria', 1888, '542213144509'],
  ],
};
const arch = { 'Ropa': 'ropa', 'Informática': 'informatica', 'Insumos de barbería': 'barberia', 'Vinoteca': 'vinoteca', 'Librería': 'libreria' };
for (const [rubro, filas] of Object.entries(R)) {
  const out = filas.map(([n, d, t, ig, s, wa, web]) => {
    const o = { provincia: 'Buenos Aires', rubro, nombreLocal: n, ubicacion: d ? `${d}, ${C}` : C };
    if (ig) { o.instagram = '@' + ig; if (s) o.seguidores = s; }
    const w = wa || waDe(t); if (w) o.whatsapp = w;
    if (t) o.telefono = fmt(t);
    if (web) o.web = web;
    o.tieneWeb = !!web;
    return o;
  });
  fs.writeFileSync(`${__dirname}/buenosaires-${arch[rubro]}.json`, JSON.stringify(out, null, 1));
  console.log(rubro, out.length);
}
