-- Estructura de Velta Panel (referencia: la app crea estas tablas sola al arrancar).
CREATE DATABASE IF NOT EXISTS velta_panel CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE velta_panel;

CREATE TABLE IF NOT EXISTS usuarios (
  id             INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  nombre         VARCHAR(60)   NOT NULL,
  usuario        VARCHAR(40)   NOT NULL,
  password       CHAR(60)      NOT NULL COMMENT 'hash bcrypt',
  rol            ENUM('superadmin', 'admin', 'equipo') NOT NULL DEFAULT 'equipo',
  provincias     TEXT          NULL COMMENT 'JSON: provincias que ve (NULL = todas)',
  rubros         TEXT          NULL COMMENT 'JSON: categorías que ve (NULL = todas)',
  creado_en      DATETIME      NOT NULL,
  actualizado_en DATETIME      NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_usuarios_usuario (usuario)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS locales (
  id                    INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  provincia             VARCHAR(60)   NOT NULL,
  ubicacion             VARCHAR(160)  NOT NULL DEFAULT '',
  nombre                VARCHAR(80)   NOT NULL DEFAULT '' COMMENT 'persona de contacto',
  nombre_local          VARCHAR(120)  NOT NULL,
  instagram             VARCHAR(120)  NULL,
  whatsapp              VARCHAR(30)   NULL,
  email                 VARCHAR(120)  NULL,
  contactado            TINYINT(1)    NOT NULL DEFAULT 0,
  contactado_por_id     INT UNSIGNED  NULL,
  contactado_por_nombre VARCHAR(60)   NULL,
  contactado_en         DATETIME      NULL,
  creado_en             DATETIME      NOT NULL,
  actualizado_en        DATETIME      NOT NULL,
  PRIMARY KEY (id),
  KEY idx_locales_provincia (provincia, nombre_local),
  CONSTRAINT fk_locales_contactado_por FOREIGN KEY (contactado_por_id) REFERENCES usuarios (id)
    ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
