// Personas del equipo que entran al panel
module.exports = (sequelize, DataTypes) => {
  const Usuario = sequelize.define(
    "Usuario",
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
      nombre: { type: DataTypes.STRING(60), allowNull: false },
      // Con esto inicia sesión (sin espacios, en minúsculas)
      usuario: {
        type: DataTypes.STRING(40),
        allowNull: false,
        unique: true,
        set(valor) {
          this.setDataValue("usuario", String(valor).trim().toLowerCase());
        },
      },
      password: { type: DataTypes.CHAR(60), allowNull: false }, // hash bcrypt
      rol: { type: DataTypes.ENUM("superadmin", "admin", "equipo"), allowNull: false, defaultValue: "equipo" },
    },
    {
      tableName: "usuarios",
      // Nunca devolver el hash salvo que se pida explícitamente
      defaultScope: { attributes: { exclude: ["password"] } },
      scopes: { conPassword: { attributes: { include: ["password"] } } },
    }
  );

  Usuario.associate = (db) => {
    Usuario.hasMany(db.Local, { as: "contactados", foreignKey: "contactadoPorId" });
  };

  return Usuario;
};
