const express = require("express");
const router = express.Router();

const usuarioController = require("../controllers/usuarioController");
const localesController = require("../controllers/localesController");
const soloLogueados = require("../middlewares/soloLogueados");
const soloInvitados = require("../middlewares/soloInvitados");
const soloAdmin = require("../middlewares/soloAdmin");
const soloSuperAdmin = require("../middlewares/soloSuperAdmin");
const limitarIntentos = require("../middlewares/limitarIntentos");
const cargarAlcance = require("../middlewares/cargarAlcance");

// ── Sesión ──────────────────────────────────────────────────
router.get("/login", soloInvitados, usuarioController.login);
router.post("/login", soloInvitados, limitarIntentos({ max: 10, nombre: "login" }), usuarioController.procesarLogin);
router.post("/logout", usuarioController.logout);

// Todo lo demás pide sesión (y carga qué provincias/categorías ve cada uno)
router.use(soloLogueados, cargarAlcance);

// ── Locales ─────────────────────────────────────────────────
router.get("/", localesController.listado);
router.get("/resumen", localesController.resumen);
router.get("/locales/estado", localesController.estado);
router.get("/locales/nuevo", soloAdmin, localesController.nuevo);
router.post("/locales", soloAdmin, localesController.crear);
router.get("/locales/:id/editar", localesController.editar);
router.put("/locales/:id", localesController.actualizar);
router.post("/locales/:id/contactado", localesController.marcarContactado);
router.delete("/locales/:id", soloAdmin, localesController.borrar);

// ── Mi contraseña ───────────────────────────────────────────
router.get("/mi-clave", usuarioController.miClave);
router.post("/mi-clave", usuarioController.guardarMiClave);

// ── Equipo (solo superadmin) ─────────────────────────────────────
router.get("/usuarios", soloSuperAdmin, usuarioController.lista);
router.post("/usuarios", soloSuperAdmin, usuarioController.crear);
router.put("/usuarios/:id/clave", soloSuperAdmin, usuarioController.cambiarClave);
router.put("/usuarios/:id/asignacion", soloSuperAdmin, usuarioController.asignar);
router.delete("/usuarios/:id", soloSuperAdmin, usuarioController.borrar);

module.exports = router;
