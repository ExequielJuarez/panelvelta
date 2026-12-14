// Genera entrerios-*.json. Fila: [nombre, dirección, teléfono Maps, instagram, seguidores, whatsapp, web]
const fs = require('fs');
const C = 'Paraná';
const AREA = '0343';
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
    ['La Tienda', 'Arturo Illia 608', '03434054822'],
    ['Palmetto\'s', '25 de Junio 69', '03434231812'],
    ['Gitana Plus Size', 'Peatonal San Martín', '03434436982', '', 0, '', 'gitanaplussize.com'],
    ['Boutique María B', 'Salta 336', '03434223066'],
    ['El Mago', 'San Martín', '03434233805', '', 0, '', 'tiendaelmago.com'],
    ['My Sandy Modas Urbanas', 'Paraná', '03434312364', '', 0, '', 'mysandy.com.ar'],
    ['Alma Mora', 'Hipólito Yrigoyen 471', '0343155709565', '', 0, '', 'almamoratienda.mitiendanube.com'],
    ['Andorra Jeans', 'San Martín', '03436234492'],
    ['Uomo Libre', 'San Martín', '03434696887'],
    ['Lara Indumentaria', 'Ernesto Bavio 19', '03434687637'],
    ['El Imán Paraná', 'Gualeguaychú 182', '03434318323'],
    ['Paulina Mayorista de Lencería', '9 de Julio 317', '03434178922', '', 0, '', 'paulinamayorista.com.ar'],
    ['On Style', 'Andrés Pazos 26', '', '', 0, '', 'onstyleind.com.ar'],
    ['Margarita Feria', 'Leandro N. Alem 806', '', '', 0, '', 'margaritaferia.empretienda.com.ar'],
    ['Pícaras', '25 de Mayo 137', '03434312507'],
    ['Muskara Showroom', 'Av. Churruarín 279', '03434289781'],
    ['Prototype Paso del Paraná', 'Corrientes 698', '03435190404', 'prototype.pasodelparana', 7271, '5493436338827'],
    ['Cardón Paraná', 'Cervantes 200', '03433002371'],
    ['Co.Co Paraná', 'Tejeiro Martínez 550', '03434066500'],
    ['Subterráneo', '25 de Junio 345', '03434653897'],
    ['Chamalú Showroom', 'España 507', ''],
    ['Marilyn Showroom', 'San Martín', '03433006038', '', 0, '', 'marilynshop.mitiendanube.com'],
    ['Berna', '25 de Junio 86', ''],
    ['Smar Fábrica de Indumentaria', 'B. Lavaysse 970', '03434390051'],
    ['Tulum Indumentarias', 'Cnel. Pirán 801', '03436205649'],
    ['Amika\'s y Amikitos', 'Paraná', '03435060851'],
  ],
  'Informática': [
    ['PH Paraná Hardware', 'Av. Almafuerte 424', '03436109225', '', 0, '', 'paranahardware.com.ar'],
    ['Insumos PC', 'Av. Francisco Ramírez', '03434228793', '', 0, '', 'insumospc.com'],
    ['Bearzi Computación', 'Gral. Pascual Echagüe', '03433040405', '', 0, '', 'bearzi.com.ar'],
    ['Altport Computación e Insumos', 'Gral. Pascual Echagüe', '03434740360', '', 0, '', 'altport.com.ar'],
    ['Cybordata Informática', 'La Paz 56', '0343156110156', '', 0, '', 'cybordata.com.ar'],
    ['Insumax Soluciones', 'Av. de las Américas', '03435097509', '', 0, '', 'insumaxsoluciones.com.ar'],
    ['Compusys', 'Av. Almafuerte 1323', '03434347000'],
    ['Arrobapc', 'Av. Almafuerte 257', '03434343126', '', 0, '', 'arrobapc.com.ar'],
    ['La Torre Informática & Tecnología', 'Locales Ex Hipódromo', '03434722247', '', 0, '', 'latorretecno.com'],
    ['Lega Electrónica', 'Gualeguaychú 718', '03434226847', '', 0, '', 'tienda.lega.ar'],
    ['Gamerland Paraná', '9 de Julio', '0343155324757', '', 0, '', 'gamerlandparana.mitiendanube.com'],
    ['Mafer Soluciones Informáticas', 'Francisco de Bueno 315', '03435351281'],
    ['El Palacio del Cartucho', '25 de Mayo 399', '03434323137'],
    ['VTech Lab', 'Av. Churruarín 431', '03435089089', 'vtech.lab', 1086, '5493435089089'],
    ['Market Graf', 'Enrique Carbó 568', '03434310896', '', 0, '', 'marketgraflitoralparana.com'],
    ['Netcell Tienda de Tecnología', 'Av. Francisco Ramírez', '03434466699', '', 0, '', 'netcellstore.com.ar'],
    ['Cyberia', 'Pellegrini 87', '03435140920'],
    ['Carolina Tech & Info', 'Sta. Fe 320', '03434236616'],
    ['ITParaná', 'Cervantes 114', '0343155073164', '', 0, '', 'itparana.com.ar'],
    ['One Trend', 'La Paz 104', '03435045464', 'onetrend.arg', 6503, '5493435045464'],
    ['Click Tecnología e Insumos', 'Cura Álvarez 549', '0343154550307', '', 0, '', 'clicktecnologia.com.ar'],
    ['Flexo Store', 'Ernesto Bavio 28', '03435266689'],
    ['Intrahard', 'Gral. Pascual Echagüe', '03435097450', '', 0, '', 'intrahard.com'],
    ['Insumos Paraná', 'Leandro N. Alem 236', '03433000741'],
  ],
  'Insumos de barbería': [
    ['G&L Insumos para Peluquería', 'Jorge Luis Borges 620', '03435121110'],
    ['Para Peluqueros', 'Av. Francisco Ramírez', '03435006302', 'parapeluqueros_', 1832],
    ['Distribuidora Sentite Bella', 'Justo Stay 880', '03434515511', '', 0, '', 'distribuidorasb.tiendanegocio.com'],
    ['JYF Distribuciones', 'Gral. Artigas', '03436133875', '', 0, '', 'jyfdistribuciones.com.ar'],
    ['Insumos Paraná Peluquería', 'Garrigó 2174', '0343153002011', '', 0, '', 'insumosparana.empretienda.com.ar'],
    ['Mundo Cosmético', 'San Martín', '03433000104', '', 0, '', 'mundocosmetico.com.ar'],
    ['Cosmética Koré', 'Gualeguaychú 8', '0343156218869', '', 0, '', 'kore.com.ar'],
    ['Perfumería Fígaro', 'Monte Caseros 291', '03434233803', 'perfumeriafigaro', 6035, '5493434724119'],
    ['SF Distribuidora', 'Miguel David 421', '03435109061', '', 0, '', 'sfdistribuidora.com'],
    ['Mav Professional Paraná', 'Almte. Brown', '03435136973', '', 0, '', 'distribucionesbm.mitiendanube.com'],
    ['Insumos Paraná Artigas', 'Gral. Artigas', '03434340453'],
    ['El Viejo Texano', 'Av. Francisco Ramírez', '03434689713', 'elviejotexano', 1229],
    ['Perfumería Chez Juan', 'Peatonal San Martín', '03434313495'],
    ['Wendy Distribuciones', 'Gualeguaychú 152', '03434296292', '', 0, '', 'wendy.com.ar'],
    ['PROCLOR', 'Colón 505', '03435268700', '', 0, '', 'linktr.ee/proclorp'],
    ['Nazcar Showroom', 'Rubén Turi 102', '03434380758', 'nazcar.showroom', 2597],
    ['MARVEL Distribuciones', 'Tratado del Cuadrilátero', '03434408894', '', 0, '', 'marvel7.mitiendanube.com'],
    ['Lacios Perfectos', 'Paraná', '', '', 0, '', 'laciosperfectos.com'],
    ['Mega Shop Paraná', 'San Martín', '03434230262'],
  ],
  'Vinoteca': [
    ['Lavinia Vinoteca y Charcutería', 'Av. Almafuerte 1425', '03434718043'],
    ['La Guarida Wine Store', 'La Paz 330', '03435345962', 'laguarida.winestore', 8059, '', 'laguaridawine.com.ar'],
    ['La Caverna Vinoteca', 'Uruguay 392', '03434527733', 'cavernavinoteca', 2288, '5493434527733'],
    ['Garay Bebidas & Afines', 'Buenos Aires 481', '03434557799', '', 0, '', 'garaybebidas.com.ar'],
    ['The Drink Store', 'Enrique Carbó 711', '03434729644', '', 0, '', 'thedrinkstore.com.ar'],
    ['La Tasca Almacén Gourmet', 'Corrientes 779', '03434381630'],
    ['La Boutique del Vino', 'Miguel David 57', '03434058793'],
    ['Made in Escabio', 'Blas Parera 1669', '03434656300'],
    ['El Súper de las Bebidas', 'Miguel David 2119', '03435182883'],
    ['Muy Barats Bebidas', 'Av. Francisco Ramírez', '03434253557', 'muybarats', 5072],
    ['El Permitido Bebidas', 'Av. Don Bosco 2273', '03434705177'],
    ['Sakura Bebidas', 'Av. Zanni 1304', '03435063531'],
    ['Super Escabio Bebidas', 'Villaguay 594', '03434468974'],
    ['El Vinero', 'Av. de las Américas', '03434759791'],
    ['Vinoteca Cosecha Don Pichón', 'Av. Francisco Ramírez', '03434158624'],
    ['La Bordalesa Vinoteca', 'Blas Parera 1355', '03434543180'],
    ['Vinos de Ríos', 'Augusto Bravard 292', '03435255065'],
    ['Boulevard Drinks & Home', 'Blvd. Racedo', '0343153002770', 'boulevard.pna', 2206, '5493433002770'],
    ['Vinería de Origen', 'Gualeguaychú 736', '03434225042'],
    ['Vino de la Cava', 'Hipólito Yrigoyen 71', '03433102222', '', 0, '', 'vinodelacava.com'],
    ['Antares Vinoteca', 'Paraná', '03435216555'],
    ['La Barrica Vinoteca', 'Adolfo Alsina 760', '03435095610'],
    ['Vinoteca De Camino', 'Leandro N. Alem', '', 'vinoteca.decamino', 397],
    ['Sentidos Vinos y Más', 'Roberto Satler 1669', '03434507196', 'sentidos.winestore', 841, '5493434507196'],
    ['La Finca', 'Malvinas 220', '03434636861', '', 0, '', 'lafincaonline.com.ar'],
  ],
  'Librería': [
    ['Librería El Templo del Libro', 'San Juan 200', '03434313403', 'templodellibro', 5588, '5493436203513'],
    ['El Profesional Librería Técnica', '9 de Julio 201', '03434221970', '', 0, '', 'elprofesionalparana.com.ar'],
    ['Librería Pincelada', 'Av. Francisco Ramírez', '03434560824', '', 0, '', 'libreriapincelada.com.ar'],
    ['Librería Paraná Online', 'Enrique Carbó 809', '03436989891', '', 0, '', 'libreriaparana.com.ar'],
    ['Librería Francisco', 'Blas Parera 178', '03435437578', '', 0, '', 'libreriafrancisco.mitiendanube.com'],
    ['El Cuyano', 'Pellegrini', '03434314620', '', 0, '', 'elcuyano.mitiendanube.com'],
    ['Roll Maq', 'Av. Almafuerte 877', '03434247387'],
    ['Del Colegial', 'Paraná', '03434343014'],
    ['Librería del Ateneo', 'Buenos Aires 32', '03434231221', '', 0, '', 'libreriadelateneo.com.ar'],
    ['Librería Carbomaq', 'Av. Almafuerte 1621', '03434243221', '', 0, '', 'carbomaq.com.ar'],
    ['Casa Marale', 'Pablo Crausaz 26', '03434548290'],
    ['Librería La Esquina', 'Sara de Eccleston 994', '03434403009'],
    ['Purpurina Librería', 'Provincias Unidas 618', '03434045874'],
    ['Librería Klaxika', 'Paraná', '03434762090'],
    ['Pichi Juguetería Librería', 'San Martín', '0343155347222', '', 0, '', 'pichi.empretienda.com.ar'],
    ['Lucero Librería', 'Av. Francisco Ramírez', '0343154471860'],
    ['Librería Copymax', 'Buenos Aires 210', '03434162172'],
    ['Rincón Mágico', 'Gualeguaychú 73', '03434712244', 'rinconmagico.pna', 2255],
    ['Ariadna Librería y Juguetería', 'Av. Francisco Ramírez', '03434257649'],
    ['Librería Luna', 'Francia 2642', '03435239220'],
    ['Paranapaper', 'Paraná', '03434256476', '', 0, '', 'paranpaper.mitiendanube.com'],
    ['Códice Libros', 'Buenos Aires 213', '03434316149'],
    ['Librería Book Shop', 'Santos Domínguez 736', '03434341299'],
    ['Librería Rex', 'Díaz Vélez 869', '03435175803', '', 0, '', 'rexlibreria.mitiendanube.com'],
    ['Librería Betania', 'Carlos Sourigues 1132', '03435308878'],
    ['La Esfera Librería', 'Corrientes 645', '03434654585', '', 0, '', 'laesfera.com.ar'],
    ['Librería La Ñata', 'Gral. Sarobe 255', '03435008144'],
    ['Advice Bookshop', 'Paraná', '03434508999', '', 0, '', 'advice.com.ar'],
    ['Vaporeso Librería y Café', 'Nogoyá 324', '03434162690', '', 0, '', 'linktr.ee/somosvaporeso'],
    ['Librería Lo de Aldi', 'Blas Parera 632', '0343154470278'],
    ['El Aprendiz', 'Av. Ejército 3049', '', 'elaprendizparana', 3651, '5493433004697', 'elaprendizparana.com.ar'],
    ['Impacto Mayorista', 'Av. Francisco Ramírez', '', '', 0, '', 'impactomayorista.com.ar'],
    ['Librería Papel y Tijera', 'Salvador Caputto', '03434678351'],
    ['Librería Barco de Papel', 'Gregoria Matorras', '03436217837'],
    ['Maravilloso Mundo', 'San Martín', '03435034053', '', 0, '', 'maravillosomundo.com.ar'],
  ],
};
const arch = { 'Ropa': 'ropa', 'Informática': 'informatica', 'Insumos de barbería': 'barberia', 'Vinoteca': 'vinoteca', 'Librería': 'libreria' };
for (const [rubro, filas] of Object.entries(R)) {
  const out = filas.map(([n, d, t, ig, s, wa, web]) => {
    const o = { provincia: 'Entre Ríos', rubro, nombreLocal: n, ubicacion: d ? `${d}, ${C}` : C };
    if (ig) { o.instagram = '@' + ig; if (s) o.seguidores = s; }
    const w = wa || waDe(t); if (w) o.whatsapp = w;
    if (t) o.telefono = fmt(t);
    if (web) o.web = web;
    o.tieneWeb = !!web;
    return o;
  });
  fs.writeFileSync(`${__dirname}/entrerios-${arch[rubro]}.json`, JSON.stringify(out, null, 1));
  console.log(rubro, out.length);
}
