// Genera catamarca-*.json. Fila: [nombre, dirección, teléfono Maps, instagram, seguidores, whatsapp, web]
const fs = require('fs');
const C = 'San Fernando del Valle de Catamarca';
function fmt(t) { // 03834526837 -> 0383 452-6837
  t = (t || '').replace(/\D/g, '');
  if (!t) return '';
  if (/^038315/.test(t)) t = '0383' + t.slice(6);
  const m = t.match(/^(0\d{3})(\d{3})(\d{4})$/);
  return m ? `${m[1]} ${m[2]}-${m[3]}` : t;
}
function waDe(t) { // 0383 + número que no empieza con 4 => celular
  t = (t || '').replace(/\D/g, '');
  if (/^038315/.test(t)) return '549383' + t.slice(6);
  const m = t.match(/^0383(\d{7})$/);
  if (m && m[1][0] !== '4') return '549383' + m[1];
  return '';
}
const R = {
  'Ropa': [
    ['SALOMÉ Indumentaria y Accesorios', 'San Juan Apóstol 07', '03834068208', 'salome_indumentaria', 7537],
    ['Zona Zero Catamarca', 'Mate de Luna 567', '03834419090', 'zonazerocatamarca', 3140],
    ['ACTITUD Indumentaria', 'Av. Belgrano 130', '03834665555', 'actitudindumentaria', 16],
    ['Weekend', 'República 207', '03834674444'],
    ['47 Street Catamarca', 'Sarmiento 552', '03834974042', '47stcatamarca', 10900],
    ['Amaru', '', '', 'amarucatamarca', 8872, '5493834346150'],
    ['Joy Indumentaria', 'Dermidio Narváez 2394', '03834766605', 'joyindumentaria__', 4652, '', 'indumentariajoy.com'],
    ['Mafalda Moda', 'Pje. Bandera Nacional 32', '03834055590', 'mafaldamoda', 12700, '5493834055590', 'mafaldashop.com.ar'],
    ['Caviar Catamarca', 'Mota Botello 391', '03834022865', 'caviar_catamarca', 1921],
    ['Momosha', 'Salta 737', '03834614744', 'momosha_store', 2701, '5493834614744'],
    ['El Buen Vestir', 'Rivadavia 710', '03834429034'],
    ['Man Indumentaria', 'Rivadavia 577', '03834450692', 'manindumentariacatamarca', 1632],
    ['Mala Mía', 'Sarmiento 820', '03834900591', 'malamiacatamarca', 304],
    ['Attrazione', '', '03834192695', 'attrazione.cat', 687, '5493834192695'],
    ['Allegra', 'Sto. Domingo de Guzmán 1250', '03834015717', 'allegra.catamarca', 10000, '', 'allegracatamarca.mitiendanube.com'],
    ['Renacer Indumentaria', '', '03834288086', 'renacerindumentariaof', 395, '543834288086'],
    ['Valeria Boutique', 'Adán Quiroga 288', ''],
    ['MUNNA', '', '03834337065'],
    ['Laymi', 'Salta 713', '03834421397', 'laymi.indumentaria', 607],
    ['Sol del Norte', 'Sarmiento 590', '03834454813'],
    ['Amore', 'Mate de Luna 580', '03833435650', 'amore_catamarca1', 11300],
    ['Like Moda', 'Vicario Segura 722', '', 'likeokcatamarca', 4775],
    ['MAMUSHKA', 'Caseros 58', '', 'mamushka.indumentaria_', 58300],
    ['Dios Te Salve', 'Maipú 685', '03834256775', 'dts_catamarca', 13200, '5493834052286'],
    ['VALKA', '9 de Julio 406', '0383154011869', 'valka_indumentaria', 972, '', 'valkashop.com.ar'],
    ['Stulook', 'Dr. E. Maradona 299', '03834911014', 'stulook_', 10200],
    ['Los6miles Outdoor', '', '03834291283'],
    ['AngelCe Lencería', 'Estanislao Maldones 220', '03834292088', 'angelcelenceria', 22900, '', 'angelcelenceria.com.ar'],
    ['Tienda Desde el Alma', 'Chacabuco 588', '03834590940', 'desdeelalma.tienda', 14300, '', 'tiendadesdeelalma.com'],
    ['BS Indumentaria Deportiva', 'Obispo Esquiú 385', '03834291840'],
    ['J&L Indumentaria', 'Sarmiento 1068', '03833457618'],
    ['Vizzenza', 'Av. Ramón Recalde 3236', '03834779155', 'vizzenza.ind', 1396, '5493834779155'],
    ['Ginger Indumentaria', '', '', 'gingerindumentaria.cta', 8982, '', 'gingerindumentaria.com'],
  ],
  'Informática': [
    ['Compu Doctor', 'Pasaje Las Rejas', '03834526837', 'compu_doctor', 674, '5493834526837'],
    ['Vinderman Tecnología Informática', 'República 845', '03834541222', 'vindermantecno', 254],
    ['ENTER Soluciones Informáticas', 'Mariano Moreno Nte. 531', '03834354522', 'enter_soluciones', 1379, '5493834354522'],
    ['NoaWeb', 'Rivadavia 856, Galería Libertad', '03834853653', 'noa_web', 7703, '', 'noaweb.com.ar'],
    ['EM Informática', 'B° Montecristo Mz 91', '03834346047', '', 0, '', 'em-informatica.odoo.com'],
    ['Compuservice', '', '03834028018', '', 0, '', 'compuservice.com.ar'],
    ['PC Catamarca', '', '03834266363', 'pccatamarca', 1633, '', 'catalogo.treinta.co/pccatamarca-tienda'],
    ['365 Computación', '', '', '365.computacion', 74],
    ['Byron Gaming Informática', '', '', 'byrongaminginformatica', 568, '543834395903'],
  ],
  'Insumos de barbería': [
    ['Bertoldi Perfumería Profesional', 'Sarmiento 1054', '03512006939'],
    ['BLP Insumos de Barbería', '', '03834881944', 'insumosbarberlp', 157, '', 'tienda.treinta.co/blpinsumos'],
    ['Líquidos Para Alisados Catamarca', 'C. Echeverría 438', '03834379565', 'alisados.aah', 2911, '543834348952'],
    ['Coketa Tu Estilo', 'Graciela Araoz 700', '03834015448', 'coketa_tu_estilo', 1105, '5493834905396'],
    ['Nueva Diva', 'República 330', '03834272744', 'nuevadivamakeup', 2589],
  ],
  'Vinoteca': [
    ['Galpón de Vinos', 'Medrano 500', '03834022155', 'galpondevinos', 2037],
    ['El Bodegón de Manuel', '', '03834272468'],
    ['Alma Andina Vinoteca', 'Av. Virgen del Valle Nte 96', '03513993446', 'almaandina.vinoteca', 453, '543513993446'],
    ['La Vinoteca - Burrata', 'Av. Illia 960', '03834969470'],
    ['La Casa Del Vino', 'Av. Alem 1100', ''],
    ['Vinoteca Calavera No Chilla', 'Chacabuco 35', '03834056192', 'calavera.no.chilla_', 1175],
    ['LA VINOTECA', 'Esquiú 517', '03834966470'],
    ['VyD Club de Vinos', 'Salta 11', ''],
    ['diVinos Regalería', 'República 34', '03834019123', 'divinoscatamarcaok', 849, '', 'divinos.ar'],
    ['Catadores Vinoteca', 'Caseros 137', '', 'catadores.vinoteca', 1469],
    ['Vinería Parrales de Tinogasta', 'Av. Alem 1061', '03834367293', 'vineria.parrales.de.tinogasta', 466],
    ['Vinoteca Jere', '', '03834640441', 'vinotecajere', 64],
    ['Bodega Michango', 'Av. Pres. Castillo 4181', '0383154699953', '', 0, '', 'bodegamichango.com'],
    ['El Cardón Representaciones', 'Junín 814', '03834690017'],
    ['LAKSHMI Vinoteca y Kiosco', 'C. Vicente Ponessa 14', '03834840319'],
    ['24/7 Drinks', '', '03834035775'],
    ['Sr Fulano Vinoteca', 'Av. Enrique Ocampo 830', '03834426054', 'srfulanok', 992],
    ['Central de Bebidas', '', '0383154296315', 'centraldebebidas', 82],
    ['Gustos Catamarqueños', '25 de Mayo 742', '03834613414'],
    ['Tienda Natural Los Toneles', 'Av. Illia 531', '03834080064'],
    ['Casa Febo', '', '03834409295'],
  ],
  'Librería': [
    ['Librería Trébol', 'Mota Botello 690', '03834745641'],
    ['Softmania', 'Av. Galíndez', '03834920671'],
    ['Del Norte Librería y Juguetería', 'República 860', '03834212333', 'delnortelibreria', 4962, '5493834212333', 'libreriasdelnorte.com.ar'],
    ['Librería y Regalería Los Ángeles', 'Av. Colón 1540', '03834910665', 'libreria_losangeles_', 34],
    ['Librería San José', 'Av. Virgen del Valle Nte', '03834020413', 'libreriasanjose.catamarca', 3006, '543834020413'],
    ['Librería Mi Mundo', 'Los Algarrobos casa 225', '03834270912'],
    ['Nisoli', 'Diego de Rojas 386', '03834430360'],
    ['Catálogos Librería', 'República 516', '03834432888', 'catalogoslib', 2917, '', 'libreriacatalogos.mitiendanube.com'],
    ['Medimar Juguetería Cotillón', '', '03834041563'],
    ['TU LIBRERÍA', '', '03834628745'],
    ['Caleido Librería y Juguetería', 'Mota Botello 1132', '03834065955', 'i.caleido', 1287, '', 'caleido3.mitiendanube.com'],
    ['Librería y Regalería ALEGRÍA', 'Av. Güemes 856', '03834924080'],
    ['Librería Aylin', '', '03834521374'],
    ['Librería a la Carta', 'Esquiú 781', '', 'libreriaalacarta', 1363, '', 'libreriaalacarta.mitiendanube.com'],
    ['Librería y Gráfica Salomón', 'Maipú 512', '03834404814', 'libreriasalomon.cat', 1035],
    ['Librería Papel y Tijera', 'Caleta Olivia 1636', '03834679523'],
  ],
};
const arch = { 'Ropa': 'ropa', 'Informática': 'informatica', 'Insumos de barbería': 'barberia', 'Vinoteca': 'vinoteca', 'Librería': 'libreria' };
for (const [rubro, filas] of Object.entries(R)) {
  const out = filas.map(([n, d, t, ig, s, wa, web]) => {
    const o = { provincia: 'Catamarca', rubro, nombreLocal: n, ubicacion: d ? `${d}, ${C}` : C };
    if (ig) { o.instagram = '@' + ig; o.seguidores = s; }
    const w = wa || waDe(t); if (w) o.whatsapp = w;
    if (t) o.telefono = fmt(t);
    if (web) o.web = web;
    o.tieneWeb = !!web;
    return o;
  });
  fs.writeFileSync(`${__dirname}/catamarca-${arch[rubro]}.json`, JSON.stringify(out, null, 1));
  console.log(rubro, out.length);
}
