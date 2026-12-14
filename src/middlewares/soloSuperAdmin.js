// Solo para el superadmin (crear y borrar usuarios)
const { esSuperAdmin } = require("../helpers/roles");
module.exports = (req, res, next) => {
  if (esSuperAdmin(req.session.usuarioLogueado)) return next();
  res.status(403).render("error", { titulo: "Sin permiso", mensaje: "Solo el superadmin puede manejar los usuarios.", codigo: 403 });
};
