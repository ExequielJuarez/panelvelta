# Velta Panel

Panel interno con inicio de sesión: listado de locales dividido por provincia
(ubicación, nombre, nombre del local, Instagram, WhatsApp y Gmail de contacto)
con una casilla **Contactado** que guarda quién lo marcó. Todo el equipo ve
"Contactado por *Nombre*" al costado, y se actualiza solo cada 8 segundos.

Misma estructura que Jardín Wines: Express + EJS + Sequelize (MySQL) + sesiones.

## Arrancar

1. MySQL encendido (XAMPP o similar).
2. Copiá `.env.example` como `.env` (ya hay uno con los valores de esta compu).
3. `npm install`
4. `npm start` → http://localhost:3000

La base `velta_panel` y sus tablas se crean solas al arrancar.

## Acceso

- Usuario **admin** / contraseña **admin1234** (rol **superadmin**; cambiala en
  *Cambiar mi contraseña*; `ADMIN_PASSWORD` en el `.env` solo sirve para la contraseña inicial).
- Solo el superadmin crea los usuarios del equipo en **Equipo**. El *nombre* de cada usuario
  es el que aparece en "Contactado por".

## Permisos

| | Equipo | Admin | Superadmin |
|---|---|---|---|
| Ver el listado, buscar y filtrar | ✔ | ✔ | ✔ |
| Agregar y editar locales | ✔ | ✔ | ✔ |
| Marcar "contactado" | ✔ | ✔ | ✔ |
| Desmarcar uno que marcó otra persona | ✘ | ✔ | ✔ |
| Borrar locales | ✘ | ✔ | ✔ |
| Crear/borrar usuarios y cambiar contraseñas | ✘ | ✘ | ✔ |

## Estructura

```
src/
  app.js                      servidor
  routes/index.Routes.js      rutas
  controllers/                localesController, usuarioController
  middlewares/                soloLogueados, soloInvitados, soloAdmin, limitarIntentos
  model/database/             config, modelos (Usuario, Local) y preparar.js
  views/                      login, listado, local-form, usuarios, mi-clave, error
  data/provincias.js          las 24 provincias
public/css, public/js/panel.js
database/schema.sql, database/instalar.js (npm run db:instalar -- --ejemplo)
```
