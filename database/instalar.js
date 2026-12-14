// Crea la base de datos y las tablas (y el admin fijo) sin arrancar el servidor.
//   npm run db:instalar             → crea lo que falte (no borra nada)
//   npm run db:instalar -- --ejemplo → además carga algunos locales de ejemplo
// Igual no hace falta: "npm start" hace lo mismo al arrancar.
const { preparar } = require("../src/model/database/preparar");

const EJEMPLOS = [
  { provincia: "Tucumán", ubicacion: "San Miguel de Tucumán", nombre: "Laura", nombreLocal: "Local de ejemplo 1", instagram: "@ejemplo1", whatsapp: "5493810000000", email: "ejemplo1@gmail.com" },
  { provincia: "Córdoba", ubicacion: "Córdoba Capital", nombre: "Martín", nombreLocal: "Local de ejemplo 2", instagram: "@ejemplo2", whatsapp: "5493510000000", email: "ejemplo2@gmail.com" },
  { provincia: "Buenos Aires", ubicacion: "La Plata", nombre: "Sofía", nombreLocal: "Local de ejemplo 3", instagram: "@ejemplo3", whatsapp: "5492210000000", email: "ejemplo3@gmail.com" },
];

(async () => {
  try {
    const db = await preparar();
    if (process.argv.includes("--ejemplo")) {
      await db.Local.bulkCreate(EJEMPLOS);
      console.log(`→ ${EJEMPLOS.length} locales de ejemplo cargados`);
    }
    console.log(`✅ Base de datos "${db.sequelize.config.database}" lista.`);
    await db.sequelize.close();
  } catch (error) {
    console.error("❌ No se pudo instalar la base de datos:", error.message);
    process.exitCode = 1;
  }
})();
