-- ============================================================
--  CaféSV — Esquema de base de datos
--  Tabla: fincas cafetaleras de El Salvador
-- ============================================================

DROP TABLE IF EXISTS fincas;

CREATE TABLE fincas (
    id            SERIAL PRIMARY KEY,
    nombre        VARCHAR(120) NOT NULL,
    region        VARCHAR(60)  NOT NULL,   -- cordillera / region cafetalera
    municipio     VARCHAR(80),
    altitud_msnm  INTEGER      CHECK (altitud_msnm BETWEEN 0 AND 3000),
    variedad      VARCHAR(60),             -- Bourbon, Pacas, Pacamara, Catuai...
    proceso       VARCHAR(40),             -- lavado, natural, honey
    notas_cata    TEXT,
    puntaje_taza  NUMERIC(4,1) CHECK (puntaje_taza BETWEEN 0 AND 100),
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- Indice para acelerar el filtro por region.
CREATE INDEX idx_fincas_region ON fincas (region);
