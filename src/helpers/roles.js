// Roles del panel:
//   superadmin → todo, y es el único que crea/borra usuarios
//   admin      → además del equipo: carga y borra locales, y desmarca contactos de otros
//   equipo     → ve el listado, edita locales y marca contactos
const esSuperAdmin = (u) => u?.rol === "superadmin";
const esAdmin = (u) => u?.rol === "admin" || u?.rol === "superadmin";
const NOMBRE_ROL = { superadmin: "Superadmin", admin: "Admin", equipo: "Equipo" };
const nombreRol = (rol) => NOMBRE_ROL[rol] || "Equipo";

module.exports = { esSuperAdmin, esAdmin, nombreRol, ROLES: Object.keys(NOMBRE_ROL) };
