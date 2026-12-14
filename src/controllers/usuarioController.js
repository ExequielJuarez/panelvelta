const bcrypt = require("bcryptjs");
const db = require("../model/database/models");
const PROVINCIAS = require("../data/provincias");
const RUBROS = require("../data/rubros");

// Lee los checkboxes de provincias/categorías (si marcó todas, se guarda como "todas")
const elegidas = (valor, opciones) => {
  const marcadas = [].concat(valor || []).map(String);
  const lista = opciones.filter((o) => marcadas.includes(o));
  return lista.length === opciones.length ? [] : lista;
};

// Datos comunes de la pantalla de usuarios (siempre con todas las opciones)
async function pantallaUsuarios(extra) {
  const usuarios = await db.Usuario.findAll({ order: [["rol", "ASC"], ["nombre", "ASC"]] });
  const contactos = await db.Local.findAll({
    attributes: ["contactadoPorId", [db.sequelize.fn("COUNT", db.sequelize.col("id")), "n"]],
    where: { contactado: true },
    group: ["contactadoPorId"],
    raw: true,
  });
  const porUsuario = Object.fromEntries(contactos.map((c) => [c.contactadoPorId, Number(c.n)]));
  return { titulo: "Equipo", seccion: "usuarios", usuarios, porUsuario, error: null, valores: {}, provincias: PROVINCIAS, rubros: RUBROS, ...extra };
}

// Solo permitimos volver a rutas internas
const destinoSeguro = (url) =>
  typeof url === "string" && url.startsWith("/") && !url.startsWith("//") && !url.includes("\\") ? url : "/";

// Lo que se guarda en la sesión (nunca el hash)
const datosSesion = (u) => ({ id: u.id, nombre: u.nombre, usuario: u.usuario, rol: u.rol });

module.exports = {
  login(req, res) {
    res.render("login", { titulo: "Iniciar sesión", error: null, valor: "" });
  },

  async procesarLogin(req, res) {
    const usuario = String(req.body.usuario || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const encontrado = usuario && (await db.Usuario.scope("conPassword").findOne({ where: { usuario } }));
    if (!encontrado || !bcrypt.compareSync(password, encontrado.password)) {
      return res.status(401).render("login", { titulo: "Iniciar sesión", error: "Usuario o contraseña incorrectos.", valor: usuario });
    }
    const volver = req.session.volver;
    // Sesión nueva (evita fijación de sesión)
    req.session.regenerate((err) => {
      if (err) return res.status(500).render("login", { titulo: "Iniciar sesión", error: "No pudimos iniciar sesión, probá de nuevo.", valor: usuario });
      req.session.usuarioLogueado = datosSesion(encontrado);
      if (req.body.recordar) req.session.cookie.maxAge = 30 * 24 * 60 * 60 * 1000;
      req.session.flash = `¡Hola, ${encontrado.nombre}!`;
      req.session.save(() => res.redirect(destinoSeguro(volver)));
    });
  },

  logout(req, res) {
    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      res.redirect("/login");
    });
  },

  // ── Usuarios del equipo (solo superadmin) ───────────────────────
  async lista(req, res) {
    res.render("usuarios", await pantallaUsuarios());
  },

  async crear(req, res) {
    const valores = {
      nombre: String(req.body.nombre || "").trim(),
      usuario: String(req.body.usuario || "").trim().toLowerCase(),
      rol: ["superadmin", "admin"].includes(req.body.rol) ? req.body.rol : "equipo",
      provincias: elegidas(req.body.provincias, PROVINCIAS),
      rubros: elegidas(req.body.rubros, RUBROS),
    };
    const password = String(req.body.password || "");
    let error = null;
    if (!valores.nombre) error = "Escribí el nombre (es el que va a salir en \"Contactado por\").";
    else if (!/^[a-z0-9._-]{3,40}$/.test(valores.usuario)) error = "El usuario tiene que tener de 3 a 40 letras o números, sin espacios.";
    else if (password.length < 6) error = "La contraseña tiene que tener al menos 6 caracteres.";
    else if (await db.Usuario.count({ where: { usuario: valores.usuario } })) error = "Ese usuario ya existe.";

    if (error) return res.status(422).render("usuarios", await pantallaUsuarios({ error, valores }));
    await db.Usuario.create({ ...valores, password: bcrypt.hashSync(password, 10) });
    req.session.flash = `Usuario "${valores.usuario}" creado.`;
    res.redirect("/usuarios");
  },

  async cambiarClave(req, res) {
    const password = String(req.body.password || "");
    const u = await db.Usuario.findByPk(req.params.id);
    if (!u) return res.redirect("/usuarios");
    if (password.length < 6) {
      req.session.flash = "La contraseña tiene que tener al menos 6 caracteres.";
      return res.redirect("/usuarios");
    }
    await u.update({ password: bcrypt.hashSync(password, 10) });
    req.session.flash = `Contraseña de ${u.nombre} actualizada.`;
    res.redirect("/usuarios");
  },

  // Provincias y categorías que ve cada usuario (nada marcado = todas)
  async asignar(req, res) {
    const u = await db.Usuario.findByPk(req.params.id);
    if (!u) return res.redirect("/usuarios");
    await u.update({ provincias: elegidas(req.body.provincias, PROVINCIAS), rubros: elegidas(req.body.rubros, RUBROS) });
    req.session.flash = `Asignación de ${u.nombre} guardada.`;
    res.redirect("/usuarios");
  },

  async borrar(req, res) {
    const id = Number(req.params.id);
    if (id === req.session.usuarioLogueado.id) {
      req.session.flash = "No podés borrar tu propio usuario.";
      return res.redirect("/usuarios");
    }
    const u = await db.Usuario.findByPk(id);
    if (u) {
      await u.destroy();
      req.session.flash = `Usuario ${u.nombre} borrado. Los locales que contactó siguen mostrando su nombre.`;
    }
    res.redirect("/usuarios");
  },

  // Cada uno puede cambiar su propia contraseña
  miClave(req, res) {
    res.render("mi-clave", { titulo: "Mi contraseña", seccion: "", error: null });
  },

  async guardarMiClave(req, res) {
    const actual = String(req.body.actual || "");
    const nueva = String(req.body.nueva || "");
    const u = await db.Usuario.scope("conPassword").findByPk(req.session.usuarioLogueado.id);
    let error = null;
    if (!u || !bcrypt.compareSync(actual, u.password)) error = "La contraseña actual no es correcta.";
    else if (nueva.length < 6) error = "La nueva contraseña tiene que tener al menos 6 caracteres.";
    else if (nueva !== req.body.repetir) error = "Las contraseñas nuevas no coinciden.";
    if (error) return res.status(422).render("mi-clave", { titulo: "Mi contraseña", seccion: "", error });
    await u.update({ password: bcrypt.hashSync(nueva, 10) });
    req.session.flash = "Tu contraseña se cambió.";
    res.redirect("/");
  },
};
