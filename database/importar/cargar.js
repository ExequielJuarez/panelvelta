// Carga locales desde un archivo JSON sin repetir (mismo nombre + provincia = se actualiza).
//   node database/importar/cargar.js database/importar/tucuman-ropa.json
// Cada elemento: { provincia, nombreLocal, rubro, ubicacion, telefono, whatsapp, instagram, email, web, tieneWeb }
const fs = require("fs");
const path = require("path");
const { preparar } = require("../../src/model/database/preparar");

(async () => {
  const archivo = process.argv[2];
  if (!archivo) return console.error("Falta el archivo JSON");
  const lista = JSON.parse(fs.readFileSync(path.resolve(archivo), "utf8"));
  const db = await preparar();
  let nuevos = 0, actualizados = 0;
  for (const item of lista) {
    const datos = Object.fromEntries(Object.entries(item).filter(([, v]) => v !== undefined && v !== ""));
    const existente = await db.Local.findOne({ where: { provincia: datos.provincia, nombreLocal: datos.nombreLocal } });
    if (existente) {
      await existente.update(datos);
      actualizados++;
    } else {
      await db.Local.create(datos);
      nuevos++;
    }
  }
  console.log(`✅ ${nuevos} nuevos, ${actualizados} actualizados (${path.basename(archivo)})`);
  await db.sequelize.close();
})().catch((e) => {
  console.error("❌", e.message);
  process.exitCode = 1;
});
