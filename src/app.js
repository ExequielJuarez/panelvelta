require("dotenv").config();
const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const session = require("express-session");
const { preparar } = require("./model/database/preparar");

const app = express();
const puerto = Number(process.env.PORT) || 3000;
const host = process.env.HOST || "0.0.0.0";

// Cabeceras de seguridad básicas
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.set({
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin",
  });
  next();
});

app.use(express.static(path.join(__dirname, "../public")));
app.get("/favicon.ico", (req, res) => res.redirect(301, "/img/favicon.svg"));
app.use(express.urlencoded({ extended: false, limit: "200kb" }));
app.use(express.json({ limit: "200kb" }));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.set("trust proxy", 1);

if (!process.env.SESSION_SECRET && process.env.NODE_ENV === "production") {
  console.warn("⚠️  Falta SESSION_SECRET en las variables de entorno: usá una clave larga y secreta.");
}

app.use(
  session({
    secret: process.env.SESSION_SECRET || "clave-solo-para-desarrollo-local",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: "auto", httpOnly: true, sameSite: "lax" },
  })
);

// Helpers para las vistas
app.locals.provincias = require("./data/provincias");
app.locals.formatoFecha = (fecha) =>
  fecha
    ? new Date(fecha).toLocaleString("es-AR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
    : "";
Object.assign(app.locals, require("./helpers/enlaces"), require("./helpers/roles"));

app.use((req, res, next) => {
  res.locals.usuario = req.session.usuarioLogueado || null;
  res.locals.currentPath = req.path;
  // Mensaje de un solo uso
  res.locals.flash = req.session.flash || null;
  delete req.session.flash;
  next();
});

app.use("/", require("./routes/index.Routes"));

// Página que no existe
app.use((req, res) => res.status(404).render("error", { titulo: "Página no encontrada", mensaje: "La página que buscás no existe.", codigo: 404 }));

// Error inesperado
app.use((err, req, res, next) => {
  console.error("❌", err);
  if (req.accepts(["html", "json"]) === "json") return res.status(500).json({ ok: false, mensaje: "Error del servidor, probá de nuevo" });
  res.status(500).render("error", { titulo: "Algo salió mal", mensaje: "Tuvimos un problema. Probá de nuevo.", codigo: 500 }, (e, html) =>
    res.send(e ? "<h1>Algo salió mal</h1>" : html)
  );
});

// Arranca solo si hay conexión con la base de datos (la crea si no existe)
preparar()
  .then((db) => {
    console.log(`✅ Conectado a la base de datos "${db.sequelize.config.database}"`);
    app.listen(puerto, host, () => {
      console.log(`🚀 Velta Panel corriendo en http://localhost:${puerto}`);
    });
  })
  .catch((error) => {
    console.error("❌ No se pudo conectar con la base de datos:", error.message);
    console.error("   Revisá DB_HOST, DB_USER, DB_PASSWORD y DB_NAME en el .env y que MySQL esté encendido.");
    process.exit(1);
  });
