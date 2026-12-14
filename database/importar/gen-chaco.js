// Genera chaco-*.json. Fila: [nombre, dirección, teléfono Maps, instagram, seguidores, whatsapp, web]
const fs = require('fs');
const C = 'Resistencia, Chaco';
const AREA = '0362';
function fmt(t) {
  t = (t || '').replace(/\D/g, '');
  if (!t) return '';
  if (t.startsWith(AREA + '15')) t = AREA + t.slice(6);
  if (/^4\d{6}$/.test(t)) t = AREA + t;
  const m = t.match(/^(0\d{3})(\d{3})(\d{4})$/);
  return m ? `${m[1]} ${m[2]}-${m[3]}` : t;
}
function waDe(t) { // 0362 + número que no empieza con 4 => celular
  t = (t || '').replace(/\D/g, '');
  if (t.startsWith(AREA + '15')) return '549' + AREA.slice(1) + t.slice(6);
  const m = t.match(new RegExp('^' + AREA + '(\\d{7})$'));
  if (m && m[1][0] !== '4') return '549' + AREA.slice(1) + m[1];
  return '';
}
const R = {
  'Ropa': [
    ['Me Quiere No Me Quiere', '', '03625249916', 'mquiere', 24500, '5493625249916'],
    ['Desideria', 'Julio A. Roca 399', '03625249916', 'desideriastore', 26800, '5493625249916'],
    ['El Super de la Ropa', 'Vedia 169', '03625607888', 'superdelaropa', 34600],
    ['Pepper', 'Güemes 363', '03625293173', '', 0, '', 'ropapepper.mitiendanube.com'],
    ['Talles Especiales Entazo', 'Sta. María de Oro 330', '03625175354'],
    ['Amarena', 'Güemes 186', '03624020840', 'amarenaresistencia', 19300, '5493624072890'],
    ['Benditas', 'Sta. María de Oro 156', '03624771932', 'benditas.resistencia', 201000, '5493624771932', 'benditas.com.ar'],
    ['Lola Mora', 'Sta. María de Oro', '03624631982'],
    ['Lo de Lola Boutique', 'Julio A. Roca', '', 'lodelola.boutique', 41200, '5493624116940', 'lodelolaboutique.mitiendanube.com'],
    ['Herval Hombre', 'Juan D. Perón 226', '03624423559', 'hervalhombres', 12000, '', 'hervalhombres2.mitiendanube.com'],
    ['Locas Mayorista', 'Av. Castelli 3140', '03625177502', '', 0, '', 'locasmayoristas.mitiendanube.com'],
    ['Trópico', 'Güemes 312', '03624278796', 'tropico.oficial', 47600, '5493624278796', 'tropicotienda.com'],
    ['Creta Jeans', 'Arturo Frondizi', '03624594049', 'cretajeans', 62300, '', 'creta-jeans.com'],
    ['El Signo', 'Juan D. Perón 260', '03625554538', 'elsignorcia', 7290, '', 'el-signo.com'],
    ['47 Street', 'Av. Sarmiento 202', '03625420726', '47street_resistencia', 30700],
    ['Pipa Showroom', 'Juan B. Justo 56', '03624503277', 'pipa.showroom', 79700, '5493624503277'],
    ['Extremo Rock Shop', 'Salta 160', '03794993431', 'extremorockshop', 6431, '5493794993431'],
    ['Las Puertas', 'Almte. Brown 282', '0362154986107', '', 0, '', 'laspuertas.com.ar'],
    ['El Clan', 'Córdoba 117', '03624915767', 'el.clann', 31400, '5493624915767', 'tiendaelclan.com'],
    ['Vestime Asuan', 'Frondizi 286', '', 'vestimeasuan', 96600, '5493624094268', 'vestimeasuan.com'],
    ['Juana García', 'Colón 168', '03625331357', 'juanagarcia.tienda', 89200, '5493625331357', 'juanagarciatienda.com'],
    ['Lola León', 'Arturo Frondizi 253', '03624829445', 'lolaleonindumentaria', 83400, '5493731609843'],
    ['Chacú', 'Carlos Pellegrini', '03624447974', 'chacuind', 16100, '', 'somoschacu.com'],
    ['Malaika', 'Don Bosco 147', '03625455255', 'malaikaglamm', 188000, '5493625455255', 'malaikaglammok.mitiendanube.com'],
    ['Devré', '', '03624451436', 'devre_resistencia', 3416, '5493624939608'],
    ['Solo Ofertas', 'Obligado 127', ''],
    ['María Daniela', 'Av. 9 de Julio', '03624306533', 'mariadanielaind', 43800],
    ['Boutique Milena', 'Av. Italia', '03624825616'],
    ['Zen Ti', 'Posadas 325', '', 'espacio.zenti', 13600, '5493624267968', 'zenti.com.ar'],
    ['G&H Lencería Mayorista', 'Vedia 331', '03624652996'],
    ['Corazón de Caballero', 'José María Paz', '0362154650901', 'corazon.de.caballerorcia', 42600, '5493625307801', 'corazondecaballero.mitiendanube.com'],
    ['Kilm', 'Sta. María de Oro 222', '', 'kilmrcia', 16200, '5493624175502'],
    ['Aura Textil', 'Av. Paraguay 145', '03624919123', 'aura.textil', 11600],
  ],
  'Informática': [
    ['RyR Computación', 'Santiago del Estero 414', '03625536555', 'ryr_computacion', 29200, '5493625536555', 'ryrcomputacion.com'],
    ['Bios Informática', 'Av. Belgrano 598', '03625435485', '', 0, '', 'biosonline.com.ar'],
    ['Arwan', 'Av. San Martín 83', '03624411605', 'arwancomputacion', 4492, '', 'arwan.com.ar'],
    ['Computar SRL', 'Ameghino 85', '03624431002', 'computarsrl', 4920, '', 'computarsrl.com.ar'],
    ['Veltron', 'Santiago del Estero 326', '03624542772', 'veltron.ar', 40100, '', 'veltronstore.com.ar'],
    ['Techfield Computación', 'Arbo y Blanco 168', '03625221679', 'techfieldrcia', 534, '5493625221679', 'techfield.com.ar'],
    ['Electrónica del Nordeste', 'Av. Italia 16', '0362154986531'],
    ['Megatech', 'Av. 9 de Julio 231', '03625426375', 'megatechinfo', 3975],
    ['Chaco Insumos', 'Juan B. Justo 509', '03624330542', 'insumoschaco', 582, '', 'chacoinsumos.mitiendanube.com'],
    ['ID Informática y Games', 'Av. Marconi 1902', '03624659240', '', 0, '', 'idinformatica.com.ar'],
    ['MAG Tecnología', 'Arturo Illia 314', '03624560351', 'mag.tecno', 5738, '5493624560351'],
    ['Servicios de Computación', 'Av. Laprida 1235', '03624626910', '', 0, '', 'servicioscomputacion.com'],
    ['Unicom', 'Av. 25 de Mayo 378', '03624317142'],
    ['Nodos Informática', 'Santa Fe 274', '03624939610', '', 0, '', 'nodosinformatica.com.ar'],
    ['Stiac Informática', 'Juan D. Perón 461', '03625430664', 'stiacinformatica', 611],
    ['Luis A. Cuadrado', 'Juan D. Perón 445', '03624432600', 'luis_a.cuadrado', 48800, '5493794271970', 'luisacuadrado.com'],
    ['Xpertum Computación', 'Córdoba 780', '03624533911', 'xpertumok', 39, '', 'xpertum.com.ar'],
    ['RD Informática', 'Los Andes', '03625524090'],
    ['Tecnomanía', 'Lisandro de la Torre 215', '03624370991', 'tecnomania_chaco', 8384],
    ['Sysmaster', 'Pilagá 2245', '03624623209'],
    ['STI Chaco', '', '03624686108', '', 0, '', 'stichaco.com.ar'],
    ['Divlec', 'Juan D. Perón 1123', '03624640277', '', 0, '', 'divlec.com'],
    ['Gechaco', '9 de Julio 1872', '03624624075', '', 0, '', 'gechaco.com.ar'],
    ['Clubio', '', '', '', 0, '', 'clubio.com.ar'],
    ['Soluciones Informáticas', 'Los Hacheros 169', '03624070213'],
    ['Tecnoflip', 'Av. Independencia 1937', '03624162494', '_tecnoflip_', 1220, '5493624162494', 'tecnoflip.empretienda.com.ar'],
    ['Users Computers', 'Hipólito Yrigoyen', '03624444040'],
    ['ECOM Chaco', 'Roque Sáenz Peña 370', '03624419300', '', 0, '', 'ecom.com.ar'],
    ['Server Informática', 'Av. Castelli 460', ''],
  ],
  'Insumos de barbería': [
    ['Hair Shop', 'Galería Alberdi, Av. Alberdi', '03625336505', 'hair_shop_insumos', 15000, '5493625336505', 'catalogo.treinta.co/WebHairshop'],
    ['Juli Productos Capilares', 'Fortín Loma Negra 2000', '03625194313'],
    ['Todo para tu Pelo', 'Julio E. Acosta 23', '03625212451', 'todoparatupelo_resistencia', 9097, '5493625212451'],
    ['Donna Cosmética Capilar', 'Av. Belgrano 634', '03624374362', 'donna.cosmeticacapilar', 10800, '543624374362'],
    ['La Estética 2000', 'José María Paz 376', '03625437775'],
    ['Distribuidora Roma', 'García Merou 255', '03624003970'],
    ['Alma Insumos', 'Av. Chaco 1299', '03625305062', 'almainsumosoficial', 10600, '', 'almainsumos.com.ar'],
    ['Distribuidora Professional Style', 'Pueyrredón 480', '03625245282', 'distribuidoraprofessionalstyle', 17900, '5493625245282'],
    ['Fanny Productos Capilares', 'Av. Castelli 2385', ''],
    ['Glows Insumos de Estética', "Ángel D'Ambra 36", '03624301167', 'glows.rcia', 1484, '5493624118755'],
  ],
  'Vinoteca': [
    ['Vinoteca Barricas', 'French 402', '03624427747', 'barricas.ar', 3530, '5493624267009', 'barricasderoble.com'],
    ['Vinoteca Sabores', '', '03624894354', 'vinotecasabores', 5623, '', 'vinotecasabores.com'],
    ['Tu Gusto Gourmet', 'Julio A. Roca', '03624766295', 'tugustogourmet', 11700, '5493624766295'],
    ['La Bodega de Kiki', 'Juan B. Justo 986', '03624276648', 'labodegadekiki', 5355, '5493625187365'],
    ['Delidrinks', 'Salta 184', '03624669644', '', 0, '', 'tiendadelidrinkschaco.com'],
    ['Los Horacios', 'Av. Laprida 406', '03625171553'],
    ['Amour du Vin', 'José Mármol 1819', '03624220187', 'amour_duvin_', 1277],
    ['Vinoteca Las Rosas', 'Salta 386', '', 'lasrosasgourmet', 7951],
    ['Fase Tres Bebidas', 'Av. M. Moreno 1099', '03624597836', 'fasetresbebidas', 10700, '543624597836'],
    ['Piper Drinks', 'Av. Laprida 781', '03625286604', 'piper.drinks', 4119, '5493625286604'],
    ['Don Sendo S.A.', 'Ruta 11 km 1006', '03624852832', 'donsendo.s.a', 8373, '5493624852832'],
    ['La Cueva Tienda de Bebidas', 'Roldán 490', '', 'tiendadebebidaslacueva', 3268],
    ['Lo de Joaqui', 'José Hernández 310', ''],
    ['Beer & Wine Almacén de Bebidas', 'Av. Mac Lean 2300', ''],
  ],
  'Librería': [
    ['Librería y Papelería Vasca', 'Arturo Illia 599', '03624427018', 'libreriavasca', 23200, '543624139820', 'libypapeleriavasca.com'],
    ['Papelar Librería', 'Brown 353', '03624930720', 'libreria_papelar_rcia', 34900, '5493624930720', 'papelar8.mitiendanube.com'],
    ['Papelera Marano', 'Juan D. Perón 763', '03624429254', 'papeleramarano', 13500, '', 'papeleramarano.com'],
    ['Librería 25 de Mayo', 'José María Paz 146', '03624435656'],
    ['Librería de La Paz', 'Av. 9 de Julio 359', '03624302107', 'libreriadelapaz', 14400, '5493624302107', 'libreriadelapaz.com.ar'],
    ['Librería Proyecto', 'Las Heras 516', '03625434023', 'proyectolalibreria', 8133, '5493624650957', 'proyectolalibreria.com'],
    ['Vasca Central', 'Arturo Illia 585', '03624887574', '', 0, '', 'vascabytop3.com.ar'],
    ['Librería Crayola', 'Santiago del Estero 454', '03625429318', 'libreriacrayola2', 3595],
    ['Dedal S.A.', 'Av. Mac Lean 165', '03624462797'],
    ['Librería Imperio', 'Juan B. Justo 36', '0362155318023', 'imperio.libreria', 40300, '', 'imperiolibreria.com.ar'],
    ['Librería García', 'Carlos Pellegrini 41', '03624790618'],
    ['San Martín Librería', 'Juan D. Perón 85', '03624913107', 'sanmartin_libreria', 2264, '543624913107'],
    ['Milka Libros', 'Franklin 513', '03624661900', 'milkalibros', 3861, '', 'milkalibros.com.ar'],
    ['Efrén López', 'Av. 25 de Mayo 856', '03624452770', 'efrenlopez.mayorista', 23600, '', 'efrenlopez.com.ar'],
    ['Ryland Papelería', 'Córdoba 10', '03624114497', 'ryland.papeleria', 2304, '5493624114497'],
    ['La Llave del Chaco', 'Arturo Illia 260', '03624435999', 'lallavedelchaco', 45100, '543624927803', 'lallavedelchaco.com.ar'],
    ['Todo Arte', 'Donovan 118', '03624761806', 'todoarte_artistica', 4030, '5493624517178'],
    ['Librería Resistir', 'Padre Cerqueira 557', '03624267662'],
    ['Kreea Tienda', 'Av. Castelli 786', ''],
    ['Librería Rivadavia', 'Av. Rivadavia 291', '03625295336', 'libreria_rivadavia', 8328],
    ['La Principal', 'Av. Alvear 136', '03624440811'],
    ['Nortegráfica', 'Cervantes 787', '03624113459', 'norte_grafica', 6738, '5493624113459'],
    ['Mirkina', '', '03624012506'],
    ['Rayuela Librería & Regalería', 'San Carlos de Bariloche', '', 'rayuela.chaco', 2482],
    ['Librería Contexto', '', '03624503053', 'libreria_contexto', 28500, '5493624312220', 'libreriacontexto.com.ar'],
    ['Librería El Árbol Amarillo', 'Av. Sarmiento 710', '03624696822', 'libreriaelarbolamarillo', 7757, '543624696822', 'elarbolamarillo.com.ar'],
    ['Librería Bochos', 'Av. Alberdi 714', '03625427690', 'bochoslibreria_chaco', 1276, '5493625554680'],
    ['Glanea Librería', 'Giachino 1842', '03624926791'],
    ['Las Cañitas', 'Necochea 281', '03624720987', 'lascanitaslibreria', 1250],
    ['Libre Max', 'Colón 599', '03624421825'],
    ['San Francisco Libros', 'Cangallo 927', '03624693576', 'san_francisco_libros', 1140, '5493624693576'],
    ['Rivas Librería', 'José María Paz 242', '03624438677'],
    ['Librería Hernandarias', 'Av. Hernandarias 1985', '03625493924'],
    ['Café y Libros', 'Av. Alberdi 252', '03624129389'],
    ['Romy Librería', '', '03624632790'],
  ],
};
const arch = { 'Ropa': 'ropa', 'Informática': 'informatica', 'Insumos de barbería': 'barberia', 'Vinoteca': 'vinoteca', 'Librería': 'libreria' };
for (const [rubro, filas] of Object.entries(R)) {
  const out = filas.map(([n, d, t, ig, s, wa, web]) => {
    const o = { provincia: 'Chaco', rubro, nombreLocal: n, ubicacion: d ? `${d}, ${C}` : C };
    if (ig) { o.instagram = '@' + ig; if (s) o.seguidores = s; }
    const w = wa || waDe(t); if (w) o.whatsapp = w;
    if (t) o.telefono = fmt(t);
    if (web) o.web = web;
    o.tieneWeb = !!web;
    return o;
  });
  fs.writeFileSync(`${__dirname}/chaco-${arch[rubro]}.json`, JSON.stringify(out, null, 1));
  console.log(rubro, out.length);
}
