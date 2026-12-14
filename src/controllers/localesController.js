const { Op } = require("sequelize");
const db = require("../model/database/models");
const { esAdmin } = require("../helpers/roles");
const { whereAlcance, puedeVer } = require("../helpers/alcance");

const CAMPOS = ["provincia", "ubicacion", "nombre", "nombreLocal", "rubro", "instagram", "whatsapp", "telefono", "email", "web"];
const LIMITES = { provincia: 60, ubicacion: 160, nombre: 80, nombreLocal: 120, rubro: 40, instagram: 120, whatsapp: 30, telefono: 30, email: 120, web: 200 };

// Rangos del filtro de seguidores
const RANGOS_SEGUIDORES = {
  "0-1000": [0, 999],
  "1000-5000": [1000, 4999],
  "5000-10000": [5000, 9999],
  "10000-50000": [10000, 49999],
  "50000+": [50000, null],
};

function leerSeguidores(valor) {
  const t = String(valor || "").trim().toLowerCase().replace(/\s/g, "");
  if (!t) return null;
  const m = t.match(/^([\d.,]+)(mil|k|m|mill(?:ones)?)?$/);
  if (!m) return null;
  let n = m[2] ? Number(m[1].replace(",", ".")) : Number(m[1].replace(/[.,]/g, ""));
  if (m[2] === "mil" || m[2] === "k") n *= 1000;
  else if (m[2]) n *= 1000000;
  return Number.isFinite(n) ? Math.round(n) : null;
}

// Lee y valida el formulario de un local
function leerFormulario(body, alcance) {
  const valores = {};
  for (const c of CAMPOS) valores[c] = String(body[c] || "").trim().slice(0, LIMITES[c]);
  const errores = {};
  if (!alcance.provincias.includes(valores.provincia)) errores.provincia = "Elegí la provincia.";
  if (!valores.nombreLocal) errores.nombreLocal = "Escribí el nombre del local.";
  if (valores.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valores.email)) errores.email = "El email no es válido.";
  if (valores.whatsapp && !/^[+\d\s()-]{6,30}$/.test(valores.whatsapp)) errores.whatsapp = "Solo números (con código de área).";
  if (valores.rubro && !alcance.rubros.includes(valores.rubro)) errores.rubro = "Elegí una categoría de la lista.";
  // Si tiene categorías asignadas, el local tiene que quedar en una de ellas (si no, no lo vería)
  else if (!valores.rubro && alcance.limitaRubros) errores.rubro = "Elegí la categoría.";
  if (valores.web && !/^https?:\/\//i.test(valores.web)) valores.web = "https://" + valores.web;
  // ¿Tiene web? "si" / "no" / vacío = sin revisar (si se cargó el link, tiene)
  // Seguidores: "12.500", "12,5 mil", "12k" → 12500
  valores.seguidores = leerSeguidores(body.seguidores);
  valores.tieneWeb = valores.web ? true : body.tieneWeb === "no" ? false : body.tieneWeb === "si" ? true : null;
  for (const c of ["rubro", "instagram", "whatsapp", "telefono", "email", "web"]) if (!valores[c]) valores[c] = null;
  return { valores, errores };
}

// Datos de "contactado" que ven todos
const estadoContacto = (l) => ({
  id: l.id,
  contactado: l.contactado,
  por: l.contactado ? l.contactadoPorNombre : null,
  porId: l.contactado ? l.contactadoPorId : null,
  en: l.contactado ? l.contactadoEn : null,
});

module.exports = {
  // Listado dividido por provincia, con filtros
  async listado(req, res) {
    const alcance = req.alcance;
    // El equipo solo filtra por web (con / sin / todas); el resto de los filtros es para admin
    const qy = esAdmin(req.session.usuarioLogueado) ? req.query : { web: req.query.web };
    const provincia = alcance.provincias.includes(qy.provincia) ? qy.provincia : "";
    const estado = ["pendientes", "contactados"].includes(qy.estado) ? qy.estado : "";
    const q = String(qy.q || "").trim().slice(0, 80);
    const rubro = alcance.rubros.includes(qy.rubro) ? qy.rubro : "";
    const web = ["sin", "con", "revisar"].includes(qy.web) ? qy.web : "";
    const seg = RANGOS_SEGUIDORES[qy.seg] ? qy.seg : "";
    const orden = qy.orden === "seguidores" ? "seguidores" : "";

    const base = whereAlcance(alcance);
    const where = { ...base };
    if (provincia) where.provincia = provincia;
    if (estado) where.contactado = estado === "contactados";
    if (rubro) where.rubro = rubro;
    if (web) where.tieneWeb = { sin: false, con: true, revisar: null }[web];
    if (seg) {
      const [min, max] = RANGOS_SEGUIDORES[seg];
      where.seguidores = max == null ? { [Op.gte]: min } : { [Op.between]: [min, max] };
    }
    if (q) {
      const like = { [Op.like]: `%${q}%` };
      where[Op.or] = [{ nombreLocal: like }, { nombre: like }, { ubicacion: like }, { instagram: like }, { email: like }, { whatsapp: like }, { telefono: like }, { web: like }];
    }

    const locales = await db.Local.findAll({ where, order: orden === "seguidores"
        ? [["provincia", "ASC"], [db.sequelize.literal("seguidores IS NULL"), "ASC"], ["seguidores", "DESC"], ["nombreLocal", "ASC"]]
        : [["provincia", "ASC"], ["nombreLocal", "ASC"]] });

    // Agrupados por provincia, en el orden de la lista de provincias
    const grupos = alcance.provincias.map((p) => ({ provincia: p, locales: locales.filter((l) => l.provincia === p) })).filter((g) => g.locales.length);

    // Cantidades por provincia (para el selector y los totales, sin filtros de búsqueda)
    const conteo = await db.Local.findAll({
      where: base,
      attributes: ["provincia", [db.sequelize.fn("COUNT", db.sequelize.col("id")), "total"], [db.sequelize.fn("SUM", db.sequelize.col("contactado")), "hechos"]],
      group: ["provincia"],
      raw: true,
    });
    const porProvincia = Object.fromEntries(conteo.map((c) => [c.provincia, { total: Number(c.total), hechos: Number(c.hechos) || 0 }]));
    const total = conteo.reduce((s, c) => s + Number(c.total), 0);
    const hechos = conteo.reduce((s, c) => s + (Number(c.hechos) || 0), 0);

    res.render("listado", {
      titulo: "Locales",
      seccion: "locales",
      grupos,
      cantidad: locales.length,
      porProvincia,
      resumen: { total, hechos, pendientes: total - hechos },
      filtros: { provincia, estado, q, rubro, web, seg, orden },
    });
  },

  // Totales aparte del listado: general, por provincia y por categoría (según lo asignado)
  async resumen(req, res) {
    const base = whereAlcance(req.alcance);
    const contar = (col) =>
      db.Local.findAll({
        where: base,
        attributes: [col, [db.sequelize.fn("COUNT", db.sequelize.col("id")), "total"], [db.sequelize.fn("SUM", db.sequelize.col("contactado")), "hechos"]],
        group: [col],
        raw: true,
      });
    const fila = (nombre, c) => ({ nombre, total: Number(c?.total) || 0, hechos: Number(c?.hechos) || 0 });
    const [porProv, porRubro] = await Promise.all([contar("provincia"), contar("rubro")]);
    const provincias = req.alcance.provincias.map((p) => fila(p, porProv.find((c) => c.provincia === p))).filter((f) => f.total);
    const rubros = req.alcance.rubros.map((r) => fila(r, porRubro.find((c) => c.rubro === r))).filter((f) => f.total);
    const sinRubro = porRubro.find((c) => !c.rubro);
    if (sinRubro) rubros.push(fila("Sin categoría", sinRubro));
    const total = provincias.reduce((s, f) => s + f.total, 0);
    const hechos = provincias.reduce((s, f) => s + f.hechos, 0);
    res.render("resumen", { titulo: "Resumen", seccion: "resumen", resumen: { total, hechos, pendientes: total - hechos }, provincias, porRubro: rubros });
  },

  nuevo(req, res) {
    const { provincias } = req.alcance;
    const provincia = provincias.includes(req.query.provincia) ? req.query.provincia : provincias.length === 1 ? provincias[0] : "";
    res.render("local-form", { titulo: "Nuevo local", seccion: "locales", local: null, valores: { provincia }, errores: {} });
  },

  async crear(req, res) {
    const { valores, errores } = leerFormulario(req.body, req.alcance);
    if (Object.keys(errores).length) {
      return res.status(422).render("local-form", { titulo: "Nuevo local", seccion: "locales", local: null, valores, errores });
    }
    await db.Local.create(valores);
    req.session.flash = `"${valores.nombreLocal}" agregado en ${valores.provincia}.`;
    res.redirect(req.body.otro ? `/locales/nuevo?provincia=${encodeURIComponent(valores.provincia)}` : `/?provincia=${encodeURIComponent(valores.provincia)}`);
  },

  async editar(req, res) {
    const local = await db.Local.findByPk(req.params.id);
    if (!puedeVer(req.alcance, local)) return res.redirect("/");
    res.render("local-form", { titulo: "Editar local", seccion: "locales", local, valores: local.get(), errores: {} });
  },

  async actualizar(req, res) {
    const local = await db.Local.findByPk(req.params.id);
    if (!puedeVer(req.alcance, local)) return res.redirect("/");
    const { valores, errores } = leerFormulario(req.body, req.alcance);
    if (Object.keys(errores).length) {
      return res.status(422).render("local-form", { titulo: "Editar local", seccion: "locales", local, valores, errores });
    }
    await local.update(valores);
    req.session.flash = `"${valores.nombreLocal}" actualizado.`;
    res.redirect(`/?provincia=${encodeURIComponent(valores.provincia)}#local-${local.id}`);
  },

  async borrar(req, res) {
    const local = await db.Local.findByPk(req.params.id);
    if (puedeVer(req.alcance, local)) {
      await local.destroy();
      req.session.flash = `"${local.nombreLocal}" borrado.`;
    }
    res.redirect("/");
  },

  // Marcar / desmarcar "contactado". Queda el nombre de quien lo marcó y lo ven todos.
  async marcarContactado(req, res) {
    const local = await db.Local.findByPk(req.params.id);
    if (!puedeVer(req.alcance, local)) return res.status(404).json({ ok: false, mensaje: "Ese local ya no existe" });
    const yo = req.session.usuarioLogueado;
    const marcar = req.body.contactado === true || req.body.contactado === "true" || req.body.contactado === "1";

    if (marcar) {
      if (local.contactado) {
        // Otro ya lo había marcado: no se pisa su nombre
        return res.json({ ok: true, ...estadoContacto(local), aviso: `Ya lo había contactado ${local.contactadoPorNombre}` });
      }
      await local.update({ contactado: true, contactadoPorId: yo.id, contactadoPorNombre: yo.nombre, contactadoEn: new Date() });
    } else {
      // Desmarcar: solo quien lo marcó o un admin
      if (local.contactado && local.contactadoPorId !== yo.id && !esAdmin(yo)) {
        return res.status(403).json({ ok: false, ...estadoContacto(local), mensaje: `Lo marcó ${local.contactadoPorNombre}: solo esa persona o un admin pueden desmarcarlo` });
      }
      await local.update({ contactado: false, contactadoPorId: null, contactadoPorNombre: null, contactadoEn: null });
    }
    res.json({ ok: true, ...estadoContacto(local) });
  },

  // Estado de contacto de todos los locales (la página lo consulta cada pocos segundos
  // para que se vea en vivo cuando otro marca uno)
  async estado(req, res) {
    const locales = await db.Local.findAll({
      where: whereAlcance(req.alcance),
      attributes: ["id", "contactado", "contactadoPorId", "contactadoPorNombre", "contactadoEn"],
    });
    res.json({ ok: true, locales: locales.map(estadoContacto) });
  },
};
