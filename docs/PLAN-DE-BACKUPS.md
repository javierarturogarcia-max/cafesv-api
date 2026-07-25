# Plan de Respaldos (Backups) — CaféSV API

**Proyecto:** API REST de Fincas Cafetaleras de El Salvador
**Base de datos:** PostgreSQL (`cafesv`)
**Equipo:** Javier Arturo García Mineros · Francisco Arcides Canales

---

## 1. ¿Qué información se respalda?

| Elemento | ¿Se respalda? | Detalle |
|---|---|---|
| Base de datos PostgreSQL completa | ✅ Sí | Esquema + datos de la tabla `fincas` (respaldo lógico con `pg_dump`). |
| Esquema y datos semilla (`database/`) | ✅ Sí | Versionados en Git; permiten reconstruir la BD desde cero. |
| Código fuente | ✅ Sí | Alojado en GitHub (repositorio remoto = copia distribuida). |
| Variables de entorno (`.env`) | ❌ No en respaldo de datos | Se documentan en `.env.example`; los valores reales se guardan en el gestor de secretos de la plataforma (Render/Railway). |
| `node_modules` | ❌ No | Se regeneran con `npm ci`. |

## 2. Frecuencia de los respaldos

| Tipo de respaldo | Frecuencia | Responsable |
|---|---|---|
| Respaldo automático gestionado (Render/Railway/Neon) | Diario | Plataforma cloud |
| Respaldo lógico manual (`pg_dump`) antes de cada despliegue mayor | Por evento | Equipo de desarrollo |
| Respaldo del código (push a GitHub) | En cada cambio (`git push`) | Equipo de desarrollo |

## 3. ¿Dónde se almacenan?

1. **Copia primaria:** snapshots automáticos del proveedor de base de datos en la nube (Render/Railway/Neon).
2. **Copia secundaria (regla 3-2-1):** archivo `.dump` descargado y guardado en un almacenamiento externo distinto (Google Drive del equipo).
3. **Código y estructura:** repositorio Git remoto en GitHub.

> **Regla 3-2-1:** 3 copias de los datos, en 2 medios distintos, con 1 copia fuera del sitio principal.

## 4. Procedimiento de recuperación ante fallos (restore)

**Objetivos:** RPO ≤ 24 h (máxima pérdida de datos tolerable) · RTO ≤ 1 h (tiempo máximo de recuperación).

### a) Crear un respaldo lógico
```bash
pg_dump "$DATABASE_URL" -F c -f cafesv_$(date +%Y%m%d).dump
```

### b) Restaurar desde el respaldo
```bash
# 1. Crear base de datos limpia (si aplica)
createdb cafesv

# 2. Restaurar el archivo .dump
pg_restore --clean --if-exists -d "$DATABASE_URL" cafesv_YYYYMMDD.dump
```

### c) Reconstrucción total desde el repositorio (plan B)
```bash
git clone <repo>
npm ci
npm run db:seed      # recrea esquema + datos semilla
```

### d) Verificación posterior
```bash
curl https://<url-produccion>/health/db   # debe responder {"status":"ok"}
```

## 5. Retención y verificación

- **Retención:** se conservan los últimos 7 respaldos diarios.
- **Verificación mensual:** se restaura un respaldo en una base de datos de prueba para confirmar que es recuperable (un respaldo sin probar no es un respaldo).
