// Locales del listado (divididos por provincia)
module.exports = (sequelize, DataTypes) => {
  const Local = sequelize.define(
    "Local",
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
      provincia: { type: DataTypes.STRING(60), allowNull: false },
      ubicacion: { type: DataTypes.STRING(160), allowNull: false, defaultValue: "" }, // ciudad, dirección o link de Maps
      nombre: { type: DataTypes.STRING(80), allowNull: false, defaultValue: "" }, // persona de contacto
      nombreLocal: { type: DataTypes.STRING(120), allowNull: false },
      instagram: DataTypes.STRING(120),
      whatsapp: DataTypes.STRING(30),
      email: DataTypes.STRING(120),
      rubro: DataTypes.STRING(40),
      seguidores: DataTypes.INTEGER.UNSIGNED, // seguidores de Instagram (null = sin dato)
      telefono: DataTypes.STRING(30),
      // Link de su página, si tiene. Siempre se guarda con https:// para que sea un link externo
      web: {
        type: DataTypes.STRING(200),
        set(valor) {
          const t = String(valor || "").trim();
          this.setDataValue("web", !t ? null : /^https?:\/\//i.test(t) ? t : "https://" + t.replace(/^\/+/, ""));
        },
      },
      tieneWeb: DataTypes.BOOLEAN, // true / false / null = sin revisar
      contactado: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      contactadoPorId: DataTypes.INTEGER.UNSIGNED,
      // Se guarda también el nombre: si se borra el usuario, igual se sabe quién contactó
      contactadoPorNombre: DataTypes.STRING(60),
      contactadoEn: DataTypes.DATE,
    },
    {
      tableName: "locales",
      indexes: [{ fields: ["provincia", "nombre_local"] }],
    }
  );

  Local.associate = (db) => {
    Local.belongsTo(db.Usuario, { as: "contactadoPor", foreignKey: "contactadoPorId", onDelete: "SET NULL" });
  };

  return Local;
};
