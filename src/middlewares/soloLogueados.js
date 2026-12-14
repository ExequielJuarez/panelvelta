// Sin sesión iniciada → al login (y después vuelve a donde quería ir)
module.exports = (req, res, next) => {
  if (req.session.usuarioLogueado) return next();
  if (req.accepts(["html", "json"]) === "json") return res.status(401).json({ ok: false, mensaje: "Tu sesión se cerró. Volvé a iniciar sesión." });
  req.session.volver = req.method === "GET" ? req.originalUrl : "/";
  res.redirect("/login");
};
