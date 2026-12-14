// Genera formosa-*.json. Fila: [nombre, dirección, teléfono Maps, instagram, seguidores, whatsapp, web]
const fs = require('fs');
const C = 'Formosa';
const AREA = '0370';
function fmt(t) {
  t = (t || '').replace(/\D/g, '');
  if (!t) return '';
  if (t.startsWith(AREA + '15')) t = AREA + t.slice(6);
  if (/^4\d{6}$/.test(t)) t = AREA + t;
  const m = t.match(/^(0\d{3})(\d{3})(\d{4})$/);
  return m ? `${m[1]} ${m[2]}-${m[3]}` : t;
}
function waDe(t) { // 0370 + número que no empieza con 4 => celular
  t = (t || '').replace(/\D/g, '');
  if (t.startsWith(AREA + '15')) return '549' + AREA.slice(1) + t.slice(6);
  const m = t.match(new RegExp('^' + AREA + '(\\d{7})$'));
  if (m && m[1][0] !== '4') return '549' + AREA.slice(1) + m[1];
  return '';
}
const R = {
  'Ropa': [
    ['Daira Look', 'Hipólito Yrigoyen 3470', '', 'dairalook', 3257, '5493704710037'],
    ["Stilo's", 'Belgrano 702', '03704437747', 'stilosfsa', 8630],
    ['Mayorista Formosa', 'Belgrano 56', '03704545753'],
    ['Shop Las Melonas', 'Senador Emilio Tomas 2099', '03704780997', 'shop_melonas', 19200, '5493704780997', 'shopmelonas.com'],
    ['Lovely Karma', 'Coronel Bogado 1401', '', 'lovely_karma210', 21200, '5493704668214'],
    ['Tiendas Balbi Formosa', 'España 340', '03704445244'],
    ['La Feria del Outlet', 'Corrientes 1040', '03704339899', 'feriadeloutlet', 69200],
    ['Pampero Formosa', 'Belgrano 645', '03704567005', 'pamperoformosa', 6490],
    ['Amoretta Chic', 'Jonas Salk 44', '03704709388', 'amorettachic', 9052],
    ['Meraky Indumentaria', 'Mitre 1640', '', 'meraky.indumentaria', 9846],
    ['Histérica Boutique', '', '03704414268', 'histericafh', 6777, '', 'histericafh.com'],
    ['Boutique Priscila', 'Maipú 2080', ''],
    ['Fatme Boutique', 'Peatonal Rivadavia 657', '03704782447', 'fatmeboutique', 7426, '5493704782447'],
    ['Madreselva', 'Av. Néstor Kirchner 6424', '03704672740', 'madreselva_ropa', 178],
    ['Kr Store', 'B° Juan Manuel de Rosas', '03704993717', 'kr.storeok', 18200, '5493704993717', 'krshowroom.empretienda.com.ar'],
    ['Zulma Mayorista', 'Senador Emilio Tomas', ''],
    ['Hendy Multimarca', 'España 108', '', 'hendyformosa.ok', 13200, '5493704683021', 'hendyformosamultimarca.mitiendanube.com'],
    ['NYAN', 'Av. 25 de Mayo 259', '', 'nyanformosa', 4812],
    ['MV Indumentaria', 'Av. Chaco', '03704237603', 'mvindumentaria__', 9795],
    ['Tiendas Genes', 'Belgrano 666', '', 'genesformosa', 1732, '5493704837079'],
    ['Mundo Deportes', 'Brandsen 40', '03704611339', 'mundo_deportes_formosa', 292],
    ['Taverniti / Cosa Nostra', 'Pringles 656', '03704032496', 'cosanostra.taverniti', 26700, '543704032496', 'cosanostrafsa.ar'],
    ['Kabala Boutique', 'Luis Fontana 1509', '03704716896', 'kabalaboutique', 354],
    ['Sharon Boutique & Calzados', 'Av. Néstor Kirchner 4946', '03704585037', 'sharonboutique_calzados', 673, '5493704585034'],
    ['DayPink Boutique', 'Belgrano 736', '03704419665', 'daypinkboutique', 4527, '5493704563550'],
    ['Quebracho Indumentaria', 'Rivadavia 562', '03704772412', 'quebrachofsa', 27200, '543704772412'],
    ['Moda Express', 'Paraguay 444', '', 'modaexpressmayoristaok', 28200],
    ['Versus Indumentaria', 'Rivadavia 481', '03704849106', 'versus_ind', 10500, '5493704849106'],
    ['Vrossoc', 'Av. González Lelong 1390', '03704392709'],
    ['Coty Amor', 'B° Simón Bolívar', '03705200802'],
    ['Mirna Boutique', 'Mitre 568', '', 'mirnaboutiquefsa', 1630, '5493704202003'],
    ['Enmoñadas', 'Rivadavia 993', '03704388322', 'eeenmonadas', 37900, '5493704388322'],
  ],
  'Informática': [
    ['Netcom Informática', 'Av. Juan B. Justo', '03704433900', 'netcom.informatica', 994],
    ['Dr Computación', 'Eva Perón 655', '03704423103', 'drcomputacionfsa', 1523, '543704685422'],
    ['Dattamedia', 'Eva Perón 220', '03704606509', 'dattamediafsa', 496, '5493704606509'],
    ['Génesis Informática', 'Av. Juan D. Perón 2025', '03704604001', '_genesis.informatica', 153, '', 'genesisinformatica.com.ar'],
    ['Dr. Notebook', 'Ayacucho 285', '03704557922', 'drnotebookformosa', 792],
    ['DV Informática', 'Mitre 954', '03704381838'],
    ['Nea System', 'Belgrano 402', '03705045161', 'neasystemfsa', 1001, '5493705045161'],
    ['TecnoCentro', 'Rivadavia 680', '03704600000'],
    ['NNtechnology', 'Saavedra 27', '03704810846', 'nntechnology', 11900, '543704810846', 'nntechnology.shop'],
    ['CJ Informática', 'Fotheringham 4850', '03704026388', 'cj_informatica', 251, '', 'cjinformaticafsa.com'],
    ['RS Computación', '', '03704694835', 'rs_computacion_', 230, '5493704694835', 'rscomputacion.my.canva.site'],
    ['Lion Technology', 'Av. Nicolás Avellaneda 1206', '03704800527', 'lion_technology1', 1538, '', 'liontechnology.com.ar'],
    ['SYS Lab', '9 de Julio 364', '03704768485', '', 0, '', 'syslab.com.ar'],
    ['Nueva Línea Tecno', 'Av. Ana E. Elías de Canepa', '03704806500'],
    ['GA Informática', 'Jujuy 540', '03704702809', 'ga.informatica', 148],
    ['Tres Punto Cero', 'Paraguay 955', '03704422519'],
    ['3.0 Informática', 'Padre Patiño 585', '03704331579', '3.0informatica', 126],
    ['Servicios Informáticos', 'Padre Patiño 616', '03704426070'],
    ['Fast Solutions Informática', '', '03704358394'],
    ['Cytranet', '', '03704022742', 'cytranet.fps', 19100, '5493704022742'],
    ['Arroba Informática', 'Rivadavia 999', '03704422063', 'arroba.arroba.formosa', 141, '5493704338387'],
    ['ZEDD Informática', 'B° República', '03705398270'],
    ['Javfri Informática', 'Saavedra 1358', '0370154672233', '', 0, '', 'javfrinformatica.netlify.app'],
    ['Play Games', 'Rivadavia 363', '03705038398', 'playgamesformosa', 5659, '', 'tiendaplaygames.com.ar'],
    ['La PC SOS', 'Maipú 855', '03704310294'],
    ['Logical Informática', '', '03704356792', 'logicalinformatica', 257],
    ['DigiTech', 'Domingo French 1284', '03704788222'],
    ['Bytelab Store', 'Silvestre Güemes 495', '03704960942'],
  ],
  'Insumos de barbería': [
    ['Polimax Formosa', 'Sarmiento 113', '03704013442', 'polimax_formosa', 3120, '5493704013442'],
    ['Golishop', 'Av. Juan B. Cabral 1015', '03705220213', 'golishop.ok', 4717, '5493705220213'],
    ['Casa del Barbero', '', '03704342202', 'casadelbarbero.ar', 18900, '5493704342202', 'casa-del-barbero.rdi.store'],
    ['Glamour Insumos para Peluquería', 'Jujuy 611', '03704660900', 'glamouresteticca', 6883, '5493704660900'],
    ['Entre Dos', 'Av. Nicolás Avellaneda 1195', '03705026534', 'entredosestetica2', 4518, '5493705026534'],
    ['Bellísima Mayorista', '', '', 'bellisima.mayorista', 9334, '', 'bellisimamayorista.com'],
    ['Stefano Mayorista', 'Pedro Bonaccio 1586', '03704040504'],
    ['Gloss', 'José María Cabezón 927', '03704553015', 'glosscosmetika', 431],
    ['Emmel', 'Corrientes 1756', '03704590969', 'emmel.fsa', 20500, '5493704590969', 'mideseoemmel.mitiendanube.com'],
    ['Natupbelleza', 'Av. González Lelong 255', '03705060171', 'natupbelleza', 6272],
    ['Charm Accesorios', '', '03704321726'],
    ['Encantada Makeup', 'Av. Ana E. Elías de Canepa', '03704544123', 'encantada_makeup7', 41200, '5493704544123'],
    ['Campanita Beauty', '', '03705019245', 'campanita_beauty', 1699, '5493705019245'],
    ['Máximo Color', 'Luis Fontana 976', '03704600937', 'maximocolorfsa', 4497, '5493704869417'],
    ['Mundo Fem', '', '03704700808'],
    ['BaLMia Showroom', 'B° La Nueva Formosa', '03704392022', 'balmiafsa', 2170, '5493704392022'],
    ['Daari & Taurina', 'José María Amor 474', '03704714210'],
  ],
  'Vinoteca': [
    ['Las Barricas Vinos Finos', 'Av. González Lelong', '03704436897', 'lasbarricasvinosfinos', 5410, '5493704841287'],
    ['Santo Remedio Vinería', 'Rivadavia 214', '03705116060', 'santoremediovinos', 2588],
    ['Esquina España', 'Padre Patiño 683', '03704404592', 'esquinaespana505', 974],
    ['El After', 'Trinidad González 423', '03704946935'],
    ['Beer Haus', '', '03704565230'],
    ['Viva la Birra', 'Juan José Silva 155', '03704243792', 'vivalabirraformosa', 1470, '', 'vivalabirraformosa.com.ar'],
    ['La Italia Tienda de Bebidas', 'Av. Italia 2985', '03704812504', 'laitaliabebidas', 2974],
    ['El Drink', 'Juan José Silva 845', '03704540482'],
    ['VIT Market', 'Fotheringham 2485', '03704652744', 'vit.market', 59],
    ['Bodega Víctor Damiano', 'Córdoba 961', '03704508679'],
    ['La Bodega de Coli', '', '03704704369', 'la_bodega_de_coli', 2835, '5493704294137'],
    ['MV Exclusivos Vinoteca Online', '', '03704094546'],
    ['Ahí Vino Rosendo', 'Corrientes 478', '03704380998'],
    ['Puerto Vino', 'Maipú 139', ''],
    ['Vinoteca Ruta 40', 'Juan Luis Díaz 665', '03704519729', 'ruta40vinoteca', 857, '543704519729'],
    ['Bebidas Ya', 'Av. Juan B. Cabral 560', '', 'bebidas_ya_formosa', 2904, '543705247298'],
    ['Tienda de Bebidas P&M', '', '03704386733'],
  ],
  'Librería': [
    ['Capítulo Librería', 'Av. 25 de Mayo 799', '03704843911', 'capituloformosa', 11000, '5493704989428', 'capituloformosa.com'],
    ['Casa Mía', 'Av. 25 de Mayo 345', '03704269026'],
    ['Luis Gayozo S.R.L.', 'Brandsen 1936', '03704428407', 'luis_gayozo', 238],
    ['Librepapel', 'Paraguay 399', '0370154387176', 'librepapel.libreria', 229],
    ['Librería Marly', 'Rivadavia 665', '', 'libreria_marly', 1181],
    ['El Rincón del Estudiante', 'Av. Dr. Luis Gutnisky', '03705055181', 'elrincondelestudiante_2024', 2709, '5493705055181'],
    ['Librería Marine', '', '03704270130'],
    ['Librería Novedades Total', '', '03704868960'],
    ['Librería Picasso', 'Maipú 342', '03704391400', 'libreria_picasso', 1162, '5493704391400'],
    ['L&A Librería', 'Obispo Scozzina 239', '03704206324'],
    ['Eureka', 'Av. Néstor Kirchner 4665', '03704599101', 'eurekalibreria', 3531, '5493704599101'],
    ['Tuti Fruti Librería', 'Salta', '03704382091'],
    ['Rincón del Arandú', "O'Higgins 665", '03704709585', 'rincondelarandu', 136],
    ['Librería Mr. Magoo', 'Fotheringham 1200', '03704309089', 'mr.magoolibreria', 781, '5493704309089'],
    ['Pixelez Librería', 'Trinidad González 1129', '03705054472', 'pixelezlibreria', 2479, '5493705054472'],
    ['Masterbook Librería', 'Av. Dr. Luis Gutnisky 3636', '03704710027', 'masterbook.libreria', 302],
    ['Librería Marijor', 'Belgrano 658', '03704380938', 'libreria.marijor', 6891],
    ['Librería La Cumbre', 'B° Eva Perón', '03704476647'],
    ['Maivag Librería', 'Av. Néstor Kirchner 3159', '03704991261'],
    ['Librería MYC', 'Arenales 3740', '03704554840'],
    ['Librería Aby', 'Av. Italia 2916', '03705138099'],
    ['Librería Letras Sueltas', 'República de Francia 2499', '03704952478', 'letrassueltas69', 172],
    ['Ana-Fer', 'Av. González Lelong 1370', '03705200305', 'anafer2501', 171],
    ['Librería Tala', '', '03704765286', 'tala202588', 86],
    ['Librería Sueños de Colores', 'Av. González Lelong', '03704547184'],
    ['Librería Divino Niño Jesús', 'Av. Italia 2007', '03704248566'],
    ['Zenoba Librería', 'Juan José Silva 5150', '03704407321'],
    ['RyR Librería', 'Hipólito M. Rojas', '03704687850'],
    ['Librería Tío Ariel', 'Brandsen 849', '03704696298'],
    ['Libros para Crecer', 'San Martín 1020', '03704017018', 'librosparacrecer_', 11600, '', 'librosparacrecer.com.ar'],
    ['Librería La Pluma', 'B° 7 de Noviembre', '03704059648'],
    ['Librería El Estudiante', 'Pringles 1686', '03704682805'],
    ['Editorial Librería Gualamba', 'Belgrano 777', '03704427734'],
  ],
};
const arch = { 'Ropa': 'ropa', 'Informática': 'informatica', 'Insumos de barbería': 'barberia', 'Vinoteca': 'vinoteca', 'Librería': 'libreria' };
for (const [rubro, filas] of Object.entries(R)) {
  const out = filas.map(([n, d, t, ig, s, wa, web]) => {
    const o = { provincia: 'Formosa', rubro, nombreLocal: n, ubicacion: d ? `${d}, ${C}` : C };
    if (ig) { o.instagram = '@' + ig; if (s) o.seguidores = s; }
    const w = wa || waDe(t); if (w) o.whatsapp = w;
    if (t) o.telefono = fmt(t);
    if (web) o.web = web;
    o.tieneWeb = !!web;
    return o;
  });
  fs.writeFileSync(`${__dirname}/formosa-${arch[rubro]}.json`, JSON.stringify(out, null, 1));
  console.log(rubro, out.length);
}
