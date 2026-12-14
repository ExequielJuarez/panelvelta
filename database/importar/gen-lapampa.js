// Genera lapampa-*.json. Fila: [nombre, dirección, teléfono Maps, instagram, seguidores, whatsapp, web]
const fs = require('fs');
const C = 'Santa Rosa';
function fmt(t){ t=(t||'').replace(/\D/g,''); if(!t) return ''; if(t.startsWith('0295415')) t='02954'+t.slice(7); const m=t.match(/^(02954)(\d{2})(\d{4})$/); return m?`${m[1]} ${m[2]}-${m[3]}`:t; }
function waDe(t){ t=(t||'').replace(/\D/g,''); if(t.startsWith('0295415')) return '5492954'+t.slice(7); const m=t.match(/^02954(\d{6})$/); if(m&&m[1][0]!=='4') return '5492954'+m[1]; return ''; }
const R = {
  'Ropa': [
    ['Tienda Galver', '9 de Julio 71', '02954422362', '', 0, '', 'galver.com.ar'],
    ['VIA Ropa Urbana', 'Gral. Pico 135', '02954772900'],
    ['Dúo Indumentaria', '25 de Mayo 466', ''],
    ['Mora', 'Santa Rosa', '02954415272', 'morasantarosa', 8885],
    ['Delta Street Indumentaria', 'Cnel. Gil 325', '02954390108', 'deltastreet.ar', 16800, '', 'deltastreet.ar'],
    ['Signore', 'Quintana 83', '02954416316', '', 0, '', 'signore.com.ar'],
    ['Aitue Vestir', 'Santa Rosa', '02954665091', 'aituevestir', 4210],
    ['Select Sastrería', 'Pellegrini 212', '02954242800'],
    ['Kirilan Deportes', 'Hipólito Yrigoyen 202', '02954414029'],
    ['Juana La Cuerda Indumentaria', 'Mansilla 659', ''],
    ['Kraken', 'Esq. Villegas', '02954605613', '', 0, '', 'krakenshop.com.ar'],
    ['Zona Fitness Indumentaria', 'Av. San Martín 184', '02954809652', '', 0, '', 'ammazona.ar'],
    ['More Indumentaria Deportiva', 'Jones 1760', '02954438464'],
    ['La Colmena', 'Cnel. Gil 201', '02954734002'],
    ['La Tranquera Todo Grafa', 'Juan B. Justo 302', '02954561111', '', 0, '', 'latranquera.ar'],
    ['Seven Indumentaria', 'Pestalozzi 827', '02954815671', 'se7en_indumentaria_ok', 3018, '5492954592670'],
    ['De Moda Indumentaria', 'Cnel. Gil 671', '02954813136', '', 0, '', 'demodaa.com.ar'],
    ['Líbero Deportes Santa Rosa', '25 de Mayo 235', '02954385635', 'liberosantarosa', 8971],
    ['Elece Creaciones', 'Cnel. Gil 100', '02954817028'],
    ['Zhoue', 'Avellaneda 112', '0295415303440', '', 0, '', 'zhoue.com.ar'],
    ['La Cumbre Ropa Deportiva', 'Santa Rosa', '02954877524'],
    ['BienBenito Ropa+Arte', 'Hipólito Yrigoyen 702', '02954342358', '', 0, '', 'bienbenito.com.ar'],
    ['Be Strong Indumentaria Deportiva', 'Hilario Lagos 685', '02954299745', '', 0, '', 'bestrongdeportiva.mitiendanube.com'],
    ['Sarah Indumentaria', 'Av. San Martín Este 50', '', 'sarah.indumentaria', 3584],
    ['Kill Santa Rosa', 'Gral. Pico 335', '02954612882'],
    ['Renata', 'Caminito 75', '02954469732'],
    ['Rústicos', 'Mansilla 430', '0295415337874', '', 0, '', 'rusticoslp.com'],
    ['Bodacious Clothing Store', 'Hipólito Yrigoyen 25', '02954745303', '', 0, '', 'bodaciousclothing.com'],
    ['R.D Indumentaria', 'Unanue 474', '02954655253'],
    ['El Palenque Ropa de Campo', 'Juan XXIII 1753', '02954411513'],
    ['Tienda D\'tutto', 'Marcelo T. de Alvear 9', '02954704040', 'tiendadtutto', 1784],
    ['Gladis De Biasi Boutique', 'Escalante 183', '02954411527', '', 0, '', 'gladisodedebiasi.mitiendanube.com'],
    ['La Percha', 'Bartolomé Mitre 50', ''],
    ['Donatella', '9 de Julio 180', '02954591037', 'donatella.lp', 13200],
    ['Reset', 'Gral. Pico 229', '02954386511', 'reset.ind', 15400, '', 'reset3.mitiendanube.com'],
    ['La Góndola', 'Córdoba 674', '02954412619'],
    ['Vasquitas', 'Lisandro de la Torre 7', '02954378079', '', 0, '', 'vasquitas.com'],
    ['Textil Santa Rosa', 'Santa Rosa', '02954387400'],
  ],
  'Informática': [
    ['Best Informática', 'Bartolomé Mitre 243', '02954439800', '', 0, '', 'bestinformatica.com.ar'],
    ['Compu Pampa', 'Av. España 161', '02954563434'],
    ['Santa Rosa Gaming', 'Av. Pedro Luro 635', '02954217044', '', 0, '', 'santarosagaming.com.ar'],
    ['RAM Informática', 'Lebenson 3980', '02954227622', '', 0, '', 'raminformatica.com.ar'],
    ['PC Patagonia', 'Av. Ameghino 761', '02954822960'],
    ['PXL', 'Leandro N. Alem 73', '02954373062', '', 0, '', 'pxl.com.ar'],
    ['Compubyte', 'Leandro N. Alem 327', '02954647029', 'compubyte_', 3573, '', 'linktr.ee/compubyte_'],
    ['Fly Computers', 'Entre Ríos 47', '02954414496'],
    ['Mas Tecno', 'Av. San Martín 332', '02954561048'],
    ['Compumax New', 'Neuquén 72', '02954410629'],
    ['Rivera Computadoras', 'Cnel. Gil 165', '02954804203'],
    ['GMG Informática', 'José Ingenieros 1213', '02954519281'],
    ['Génesis Tecno', 'Alvear 288', '02954555062', 'genesistecno', 5583],
    ['MG Sistemas', 'Mármol 1005', '02954564400'],
    ['Printer Service', 'Lope de Vega 464', '02954529386'],
    ['M&P Insumos Tecnológicos', 'Dr. Mariano Moreno 275', '02954705052'],
    ['Tecnócodys Insumos', 'Cnel. Gil 87', '02954736933'],
    ['PC Mundo +', 'Catriló', '02954413000'],
    ['Xiram', 'Av. Spinetto', '02954455811', '', 0, '', 'xiram.com.ar'],
    ['AdicTec Soluciones Tecnológicas', 'Mármol 1299', '02954545738', 'somosadictec', 1143],
    ['Tecnocity', 'Av. España 285', '02954338238'],
    ['Insert', 'Oliver 376', '', '', 0, '', 'insert.com.ar'],
    ['Full Tec', 'Bartolomé Mitre 384', '02954274512'],
  ],
  'Insumos de barbería': [
    ['Carolina Cosmética Capilar', 'Namuncurá 375', '02954655529', 'carolinaccap', 343],
    ['Jimena Cajal Insumos de Belleza', 'Santa Rosa', '02954315591'],
    ['Daylo Plas Santa Rosa', 'Santa Rosa', '02954419560'],
    ['Status Hair Care Distribuidora', 'Av. San Martín Este 15', '02954557130', '', 0, '', 'statuslp.com.ar'],
    ['Atelier Cosmética Profesional', 'Santa Rosa', ''],
    ['B eme Insumos', 'Alfredo Bravo', '02954393138', 'b_eme_insumos', 4185],
    ['NL Distribuidora', 'Hermanos d\'Adam 1065', '02954698149'],
  ],
  'Vinoteca': [
    ['ByB Vinotecas Boutique', 'M. T. de Alvear 696', '02954549932'],
    ['La Bodega Vinoteca', 'Pellegrini 278', '02954456540'],
    ['El Tonel Vinos', 'Av. Perón', '02954412733'],
    ['Vinoteka', 'Av. Santiago Marzo', ''],
    ['Vinoteca Caminos', 'Av. Ameghino 782', ''],
    ['Vino', 'Quintana 54', '02954335443'],
    ['SM Almacén de Vinos', 'Av. Dr. Palacios 1611', '02954541770'],
    ['Vinoteca Entre Copas', 'Nicolino Locche 559', ''],
    ['Paby\'s Licorería', 'San Luis 365', '02954677951'],
    ['Borgoña Tienda de Vinos', 'Av. San Martín 730', '02954402656'],
    ['Distribuidora ByM Capel', 'Av. Santiago Marzo', '0295415677854'],
    ['Distribuidora Enzo', 'San Roque 2190', '02954514323', '', 0, '', 'distribuidoraenzo.tiendanegocio.com'],
    ['Uva Wine Bar', 'Quintana 54', '02954477634'],
  ],
  'Librería': [
    ['451 Libros', 'Av. San Martín Oeste', '02954244111', '451libros', 4896],
    ['Quijote Libros', 'Santa Rosa', '0295415742100'],
    ['Librería Escolar Arcoiris', 'T. Edison 1658', '02954417681'],
    ['Distribuidora Coronel', 'Catamarca 338', '02954242464'],
    ['Acuarela Librería Artística', 'Av. San Martín 340', '02954430426'],
    ['Petit Foto Librería y Sellos', 'Av. San Martín 648', '02954555935'],
    ['Mundo Franco Librería y Juguetería', 'Avellaneda 195', '02954411556'],
    ['AZ Librería', 'José Ingenieros 769', '0295415861018'],
    ['Biro Papelería & Accesorios', 'Av. San Martín Oeste', '02954372757'],
    ['Ananá', 'Cnel. Gil 260', '02954703997'],
    ['Librería Kabiluu', 'Santa Rosa', '02954530637', 'kabiluu_libreria', 135],
    ['Librería Juan Pablo II', 'O\'Higgins 15', ''],
    ['Grafito SRL', 'Hilario Lagos 678', '02954419009'],
    ['Polirrubro Gentili', 'Santa Rosa', '0295415818560'],
    ['Copia y Pega', 'Toscano Sur 1690', '02954641900'],
    ['Librería Tejoncito Maya', 'Bernasconi 1827', '0295415826907', '', 0, '', 'libreriatejoncitomaya.web.app'],
    ['Copi Zona', 'Oliver 322', '02954411525', '', 0, '', 'copizona.com'],
    ['UJU Mayorista', 'Av. Santiago Marzo', '02954420265', '', 0, '', 'uju.com.ar'],
    ['Librería P&P', 'Nicolino Locche 559', '0295415645075'],
  ],
};
const arch = { 'Ropa': 'ropa', 'Informática': 'informatica', 'Insumos de barbería': 'barberia', 'Vinoteca': 'vinoteca', 'Librería': 'libreria' };
for (const [rubro, filas] of Object.entries(R)) {
  const out = filas.map(([n, d, t, ig, s, wa, web]) => {
    const o = { provincia: 'La Pampa', rubro, nombreLocal: n, ubicacion: d ? `${d}, ${C}` : C };
    if (ig) { o.instagram = '@' + ig; if (s) o.seguidores = s; }
    const w = wa || waDe(t); if (w) o.whatsapp = w;
    if (t) o.telefono = fmt(t);
    if (web) o.web = web;
    o.tieneWeb = !!web;
    return o;
  });
  fs.writeFileSync(`${__dirname}/lapampa-${arch[rubro]}.json`, JSON.stringify(out, null, 1));
  console.log(rubro, out.length);
}
