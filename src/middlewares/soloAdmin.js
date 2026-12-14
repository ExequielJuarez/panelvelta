// Solo para admin o superadmin (cargar y borrar locales)
const { esAdmin } = require("../helpers/roles");
module.exports = (req, res, next) => {
  if (esAdmin(req.session.usuarioLogueado)) return next();
  if (req.accepts(["html", "json"]) === "json") return res.status(403).json({ ok: false, mensaje: "Solo un admin puede hacer esto" });
  res.status(403).render("error", { titulo: "Sin permiso", mensaje: "Solo un admin puede entrar acá.", codigo: 403 });
};
