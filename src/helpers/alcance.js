// Filtros de base y chequeos según lo que el usuario tiene asignado (req.alcance)
const { Op } = require("sequelize");

// Condición para traer solo los locales que puede ver
function whereAlcance(alcance) {
  const w = {};
  if (alcance.limitaProvincias) w.provincia = { [Op.in]: alcance.provincias };
  if (alcance.limitaRubros) w.rubro = { [Op.in]: alcance.rubros };
  return w;
}

// ¿Este local está dentro de lo asignado?
const puedeVer = (alcance, local) =>
  !!local &&
  (!alcance.limitaProvincias || alcance.provincias.includes(local.provincia)) &&
  (!alcance.limitaRubros || alcance.rubros.includes(local.rubro));

module.exports = { whereAlcance, puedeVer };
