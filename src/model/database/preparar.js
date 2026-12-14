// Deja la base lista al arrancar: la crea si no existe, crea las tablas que falten
// (no borra nada) y se asegura de que exista el admin fijo.
require("dotenv").config();
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");

const ADMIN = { nombre: "Admin", usuario: "admin", password: "admin1234", rol: "superadmin" };

async function crearBaseSiFalta() {
  const config = require("./config/config")[process.env.NODE_ENV || "development"];
  const conexion = await mysql.createConnection({
    host: config.host,
    port: config.port,
    user: config.username,
    password: config.password || undefined,
  });
  await conexion.query(
    `CREATE DATABASE IF NOT EXISTS \`${config.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
  );
  await conexion.end();
}

// El superadmin fijo (admin / admin1234) se crea solo si no hay ningún superadmin.
// Si en el .env está ADMIN_PASSWORD, se usa esa al crearlo. Después NO se vuelve a aplicar:
// la contraseña que se cambie desde el panel queda guardada aunque se reinicie el servidor.
async function asegurarAdmin(db) {
  // Bases anteriores no tenían el rol superadmin
  const { rol } = await db.sequelize.getQueryInterface().describeTable("usuarios");
  if (rol && !/superadmin/i.test(rol.type)) {
    await db.sequelize.query("ALTER TABLE usuarios MODIFY rol ENUM('superadmin', 'admin', 'equipo') NOT NULL DEFAULT 'equipo'");
    console.log("   + rol superadmin en usuarios");
  }
  const haySuper = await db.Usuario.count({ where: { rol: "superadmin" } });
  if (!haySuper) {
    const admin = await db.Usuario.findOne({ where: { usuario: ADMIN.usuario } });
    if (admin) {
      await admin.update({ rol: "superadmin" });
      console.log("👑 El usuario admin ahora es superadmin");
    } else {
      const delEnv = process.env.ADMIN_PASSWORD;
      const clave = delEnv && delEnv.length >= 8 ? delEnv : ADMIN.password;
      await db.Usuario.create({ ...ADMIN, password: bcrypt.hashSync(clave, 10) });
      console.log(`👤 Usuario superadmin creado (admin / ${clave === ADMIN.password ? "admin1234" : "la de ADMIN_PASSWORD"})`);
    }
  }
}

// Columnas que se agregaron después (sync no toca tablas que ya existen)
async function agregarColumnas(db) {
  const { DataTypes } = db.Sequelize;
  const qi = db.sequelize.getQueryInterface();
  const existentes = await qi.describeTable("locales");
  const nuevas = {
    rubro: { type: DataTypes.STRING(40) },
    telefono: { type: DataTypes.STRING(30) },
    web: { type: DataTypes.STRING(200) },
    tiene_web: { type: DataTypes.BOOLEAN },
    seguidores: { type: DataTypes.INTEGER.UNSIGNED },
  };
  for (const [col, def] of Object.entries(nuevas)) {
    if (existentes[col]) continue;
    await qi.addColumn("locales", col, { ...def, allowNull: true });
    console.log(`   + columna locales.${col}`);
  }
  const deUsuarios = await qi.describeTable("usuarios");
  for (const col of ["provincias", "rubros"]) {
    if (deUsuarios[col]) continue;
    await qi.addColumn("usuarios", col, { type: DataTypes.TEXT, allowNull: true });
    console.log(`   + columna usuarios.${col}`);
  }
}

async function preparar() {
  await crearBaseSiFalta();
  const db = require("./models");
  await db.sequelize.authenticate();
  await db.sequelize.sync();
  await agregarColumnas(db);
  await asegurarAdmin(db);
  return db;
}

module.exports = { preparar, ADMIN };
