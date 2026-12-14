// Genera sde-*.json. Fila: [nombre, dirección, teléfono Maps, instagram, seguidores, whatsapp, web]
const fs = require('fs');
const C = 'Santiago del Estero';
const AREA = '0385';
function fmt(t) {
  t = (t || '').replace(/\D/g, '');
  if (!t) return '';
  if (t.startsWith(AREA + '15')) t = AREA + t.slice(6);
  if (/^4\d{6}$/.test(t)) t = AREA + t;
  const m = t.match(/^(0\d{3})(\d{3})(\d{4})$/);
  return m ? `${m[1]} ${m[2]}-${m[3]}` : t;
}
function waDe(t) { // 0385 + número que no empieza con 4 => celular
  t = (t || '').replace(/\D/g, '');
  if (t.startsWith(AREA + '15')) return '549' + AREA.slice(1) + t.slice(6);
  const m = t.match(new RegExp('^' + AREA + '(\\d{7})$'));
  if (m && m[1][0] !== '4') return '549' + AREA.slice(1) + m[1];
  return '';
}
const R = {
  'Ropa': [
    ['La Perla', 'Avellaneda 189', '03854212777', 'laperla_tienda', 86000, '5493854181255'],
    ['Mayorista Trendy', 'Av. Aguirre Sur 557', '03854885183', 'trendysantiago', 48100, '5493854885183'],
    ['Loja Tienda de Ropa', 'Ejército Argentino Norte', ''],
    ['Las Reinas', 'Absalón Rojas 225 Loc 15', '03854216357', 'lasreinastienda', 54600, '5493855712206'],
    ['Euforia Indumentaria', 'Salta 159', '03855777329', '', 0, '', 'euforiaindumentaria.com.ar'],
    ['SCH Indumentaria', 'La Plata 189', '03855079216', 'schindumentaria.sgo', 32200, '5493855079216'],
    ['Muna Boutique', 'Av. Belgrano Sur 786', '03854180790', 'muna.sgo', 17300, '5493854180790', 'munasgo.mitiendanube.com'],
    ['Ella Decide Lencería', 'Güemes 310', '03854230368', 'elladecidelenceriaa', 82900, '', 'elladecidelenceria.com.ar'],
    ["Miki's", 'Avellaneda 364', '0385153053424', 'mikis_newstore', 24800],
    ['RUE Cool Stuff', 'Buenos Aires 291', '03855140110', '', 0, '', 'rueshop.com.ar'],
    ['Belén y Constanza Petros', 'Independencia 188', '03854223222', 'belenyconstanzapetros', 18700, '5493854180802', 'belenyconstanzapetros.com'],
    ['J-Kids', 'Peatonal Tucumán 250', ''],
    ['Solo Moda', 'Adán Rodini 1017', '03855037182'],
    ['Stone Santiago', 'Independencia 373', '0385156129055', 'stone.sgo', 3141],
    ['Lavanda Ropa Femenina', 'Tucumán', '03854213462', 'lavandasde', 16000, '5493856104051'],
    ['Lego Indumentaria Deportiva', 'Absalón Rojas 228', '', 'lego.indumentariadeportiva', 43900],
    ['Onda K-Pital', 'Salta 97', '03855719505', 'ondakpital', 2128],
    ['Menta y Limón Indumentaria', 'San Juan 274', '03854200822', 'mentaylimon_indumentaria_', 372],
    ['Tienda Santiago', 'Peatonal Tucumán 87', '03856862693'],
    ['Kanaria', 'Peatonal Tucumán 243', '03855748072'],
    ['CAV Mens', 'Perú 320', '03856258178'],
    ['Trapitos', 'Av. Belgrano Sur 248', '03854226665', 'indumentariatrapitos', 5086],
    ['Man Outfitters', 'Independencia 145', '03854227430', 'man_outfitters', 7935, '5493855382705'],
    ['Jump Shot', 'La Plata 125', '03854351444'],
    ['Vestidos by Virginia Céspedes', '', '03854812268', '', 0, '', 'vestidosinfantilesbyvc.com'],
    ['Giselle Modas', 'Avellaneda 157', '03854881213', 'gisellemodasok', 23600],
    ['Valencia Santiago', 'Absalón Rojas 225', '03856004088', 'valenciaclub.sgo', 1558],
    ['Montero Sport', 'Pellegrini 114', '0385155190739', 'monterosportsgo', 10700, '', 'monterosport.com.ar'],
    ['Mi Mona Indumentaria', 'Absalón Rojas 225 Loc 17', '03854226668'],
    ['Lavanda Talles Exclusivos', 'Avellaneda', '03856158251'],
    ['Santiago Style', '', '', 'santiagostyle.ar', 5780, '', 'santiagostyle25.mitiendanube.com'],
  ],
  'Informática': [
    ['Yethro Computación', '', '03854258394', 'yethro_computacion', 27],
    ['HL Informática', 'Mitre 195', '03854211188', 'hlinformatica', 8036, '5493856790047'],
    ['Láser Informática', 'Absalón Rojas 267', '03854281368'],
    ['Área Informática', 'Perú 67', '03854299971', 'areainformaticasde', 1423, '', 'areainformaticasde.com.ar'],
    ['Alta Gama', '24 de Septiembre 148', '03855789818'],
    ['Prosinf', 'Independencia 294', '03854213345'],
    ['Cacho Computación', 'San Francisco de Asís 185', '03854854484'],
    ['Clix Informática', 'Hipólito Yrigoyen 618', '03854252329', 'clixsantiago', 1725, '5493856889369'],
    ['Santiago Informática', 'Salta 470', '03854297329', '', 0, '', 'santiagoinformatica.com.ar'],
    ['Pixis Tech', '', '03856970135', 'pixisinformatica', 3247, '5493856970135', 'pixistech.store'],
    ['Insumos JC', 'Av. Moreno Sur 469', '03854222636'],
    ['Matach Computación', 'Av. Libertad 258', '03854293180', 'matachcomputacion', 3336, '5493854111989'],
    ['A4 Insumos', '9 de Julio 128', '03854216859', 'a4insumos', 955, '', 'a4insumos.com'],
    ['A4 Sur', 'Av. Belgrano Sur 1847', '03856010664'],
    ['Amadís Farina Tecnologías', 'Av. Libertad 202', '03854768038', 'aft.online', 3623, '5493854768038', 'aftonline.com.ar'],
    ['Extreme Computación', 'Sáenz Peña 158', '03853502689'],
    ['Universo Computación', 'Urquiza 333', '03854983252'],
    ['Mundo Informático', 'Buenos Aires 462', '03854227007'],
    ['Total PC', 'Buenos Aires 276', '03855340626', 'total_pc_informatica', 59],
    ['3D Computación', 'Necochea 568', '03856015361'],
    ['Alpha Computer', 'Av. Moreno Sur 956', '03854727740'],
    ['Intercell', '9 de Julio 342', '03855308211'],
    ['Noa Hard', 'Pedro Pablo Olaechea 721', '03854851858'],
    ['Box SGO Computación', 'Sáenz Peña 307', ''],
    ['Aefe Computación', 'Av. Roca Sur 995', ''],
    ['IMEX Informática', 'Arturo Illia 232', '03853521546', 'imex.informatica', 163],
    ['Fast Solution', 'Independencia 1051', '03856984286'],
  ],
  'Insumos de barbería': [
    ['Distribuidora Rossi', 'Av. Colón 2180', '03853129705', 'distribuidora_rossiok', 1552, '5493853129705'],
    ['Punto Estético Distribuidora', 'Av. Libertad 777', '03853137086', '', 0, '', 'puntoestetico.com.ar'],
    ['Club Capelli', 'Pellegrini 18', '03854229001', 'clubcapelli_santiagodelestero', 1614, '', 'clubcapelli.com.ar'],
    ['ProTec Insumos Esenciales', 'Mitre 336', '03854877516'],
    ['MR Productos de Belleza', '', '03855165394', 'mr.productosdebelleza', 917, '', 'mrproductosdebelleza.com.ar'],
    ['Casa Roma SRL', 'España 38, La Banda', '03854231495'],
    ['Distribuidora Estilísima', 'Av. Rivadavia 1357', '03854984560', 'estilisimaok', 3267],
    ['Nipol Distribuidora', 'Av. Moreno Sur', '03854687458', '', 0, '', 'nipol.com.ar'],
    ['Sedi Distribuidora', 'Tomás Edison 360', '0385156104106'],
  ],
  'Vinoteca': [
    ['Guim Wine Store', 'Av. Belgrano Sur 3270', '03856016464', 'guim_winestore', 12400, '5493854828886'],
    ['Vinoteca STECA', 'B° Saint-Germain Mz 20', '0385154763666'],
    ['Puracepa', 'Av. Rivadavia Oeste 1320', '03854810974'],
    ['Barrica', 'Independencia 909', ''],
    ['Pequeña Bodega', 'Dorrego 240', '03854083924', 'bodegapeque', 84, '5493854898887', 'pequenabodega4.mitiendanube.com'],
    ['Dinastía Bebidas', 'Garibaldi y Pedro León Gallo', '03855060297', 'dinastia.bebidas', 4808, '5493855060297'],
    ['La Vinoteca', 'Juncal 335', '03854503561', 'lavinoteca.sgo', 3264, '5493854028827'],
    ['Il Bambino', '24 de Septiembre 510', '03855935735', 'il_bambino_bebidas', 7154, '5493855935735', 'tiendachat.net/ilbambino'],
    ['Neurus', 'Av. Roca Sur 970', '03854722054', 'neurus.sde', 3778, '5493854788574'],
    ['Al Capone Vinoteca', '24 de Septiembre 316', '03855713331', 'alcapone.vinoteca', 5115, '5493855713331'],
    ['La Cava', 'Alvear 241', '03854257395', 'lacavatienda', 14900, '5493853124521'],
    ['El Almacén', 'Av. Moreno Sur 1059', '03856001429'],
    ['Dumas Bebidas', 'Av. Moreno Sur 1071', '03854214563', 'dumasbebidas', 3339, '5493853006696'],
    ['Giavá Vinoteca', 'Catamarca 158', '03854997868', 'giavavinoteca', 2983, '5493854997868'],
    ['Fullescabio SDE', 'Av. Roca Sur 528', '03854170008', 'fullescabiosantiagodelestero', 5374],
    ['El Especialista', 'Independencia 599', '0385154897896', 'elespecialista.sde', 1895],
  ],
  'Librería': [
    ['Librería Variette', '', '03855971853'],
    ['Marcos Vizoso Libros', '9 de Julio 117', '03855812051', 'vizosolibros', 34500],
    ['Blastoapuntes Librería', 'Av. Colón 388', '03856248712', 'blastoapuntes', 11000, '5493856248712'],
    ['Librería Pilar Chick', 'San Marcos Mz R', '03855148101'],
    ['Papelera Santiago', 'Hipólito Yrigoyen 861', '03854215968', 'papelerasantiago', 7889],
    ['Librería Judá', 'Manuel Alcorta 126', '03855894758', 'libreria_juda', 77],
    ['La Cueva Distribuidora', 'Peatonal Tucumán 127', '03854097105'],
    ['Papelería Carranza', 'Av. Belgrano Sur 1023', '03855946812', 'papeleriacarranza', 20600, '', 'papeleriacarranza.com.ar'],
    ['Papelería Basbus', 'Av. Belgrano Sur 351', '03854212757', 'papeleria_basbus', 17300, '543854209431'],
    ['Librería Los Peques', 'Quinzio 848', '03854063801', 'lospequeslibreria', 998, '543854063801'],
    ['Papelería Luisito', 'Av. del Libertador', '03854026646', 'papeleria_luisito', 39],
    ['Prefiero Amar', 'Córdoba 604', '', 'libreriacristianasde', 811],
    ['Regalería Mis Dos Nietas', 'Ángel Santilli', '03856223123'],
    ["Librería Gry's", 'Villa del Carmen Mz 3', '03856973776', 'libreria.grys', 114],
    ['Pago Donde Nací', 'Galería Gigli, Independencia', '03856023111', 'pagodondenaci', 3545, '', 'pagodondenaci.com.ar'],
    ['Génesis Creativo', 'Av. Moreno Sur 1017', '0385155742290', 'genesis.creativo', 5759, '5493855742290'],
    ['FF Crespo', 'Av. Libertad 358', '03854892451', 'ff.crespo', 3857, '5493854892451', 'ffcrespo.com.ar'],
    ['Librería Comercial Rojo', 'Juncal 29', '03855325523', 'libreriacomercialrojo', 381],
    ['Mis Libros', 'Av. Roca Sur 110', '03853036272', '', 0, '', 'mislibros18.mitiendanube.com'],
    ['San Francisco Libros Online', 'Av. Roca Sur 453', '03855820751'],
    ['Papelería Prope', 'Sgto. Cabral 2698', '03854294018', 'prope.sgo', 12900],
    ['Versión Original', 'Av. Belgrano Sur 1171', '03855003003', 'editorialversionoriginal', 325],
    ['Alternativa', 'La Rioja 189', '03854211427', 'libreriaalternativa', 249],
    ['Universal Papelería', 'Av. Belgrano Sur 1685', '03853057446', 'universalpapeleria', 2734, '', 'universalpapeleria.com.ar'],
    ['Papelería La Palmera', 'Santa Rosa 1365', '03854735260', 'tiendalapalmera.ok', 157],
    ['Giro Didáctico', '', '03854217107', '', 0, '', 'girodidactico.com'],
  ],
};
const arch = { 'Ropa': 'ropa', 'Informática': 'informatica', 'Insumos de barbería': 'barberia', 'Vinoteca': 'vinoteca', 'Librería': 'libreria' };
for (const [rubro, filas] of Object.entries(R)) {
  const out = filas.map(([n, d, t, ig, s, wa, web]) => {
    const o = { provincia: 'Santiago del Estero', rubro, nombreLocal: n, ubicacion: d ? `${d}, ${C}` : C };
    if (ig) { o.instagram = '@' + ig; if (s) o.seguidores = s; }
    const w = wa || waDe(t); if (w) o.whatsapp = w;
    if (t) o.telefono = fmt(t);
    if (web) o.web = web;
    o.tieneWeb = !!web;
    return o;
  });
  fs.writeFileSync(`${__dirname}/sde-${arch[rubro]}.json`, JSON.stringify(out, null, 1));
  console.log(rubro, out.length);
}
