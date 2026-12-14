// Carga qué provincias y categorías puede ver el usuario logueado.
// Se lee de la base en cada pedido, así un cambio del superadmin se aplica al instante.
// Lista vacía = todas. El superadmin siempre ve todo.
const db = require("../model/database/models");
const PROVINCIAS = require("../data/provincias");
const RUBROS = require("../data/rubros");

module.exports = async (req, res, next) => {
  try {
    const u = await db.Usuario.findByPk(req.session.usuarioLogueado.id);
    if (!u) {
      // Lo borraron mientras tenía la sesión abierta
      return req.session.destroy(() => res.redirect("/login"));
    }
    const todo = u.rol === "superadmin";
    const provincias = !todo && u.provincias.length ? PROVINCIAS.filter((p) => u.provincias.includes(p)) : PROVINCIAS;
    const rubros = !todo && u.rubros.length ? RUBROS.filter((r) => u.rubros.includes(r)) : RUBROS;
    req.alcance = {
      provincias,
      rubros,
      limitaProvincias: provincias.length < PROVINCIAS.length,
      limitaRubros: rubros.length < RUBROS.length,
    };
    // Las vistas usan estas listas en los selectores
    res.locals.provincias = provincias;
    res.locals.rubros = rubros;
    next();
  } catch (e) {
    next(e);
  }
};
