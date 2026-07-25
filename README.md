# ☕ CaféSV API — Fincas Cafetaleras de El Salvador

API REST construida con **Node.js + Express + PostgreSQL**, preparada para un entorno real de producción con **variables de entorno, monitoreo, plan de respaldos y despliegue automatizado (CI/CD)**.

> Actividad evaluada: *API en Producción con DevOps y CI/CD*.
> **Equipo:** Javier Arturo García Mineros · Francisco Arcides Canales.

---

## 🧭 ¿Qué hace?

Gestiona un catálogo de **fincas cafetaleras de El Salvador** (regiones como Apaneca-Ilamatepec, variedades salvadoreñas como *Pacas* y *Pacamara*, notas de cata y puntaje de taza). Permite **consultar** y **agregar** registros.

## 🛠️ Tecnologías

- **Node.js 22** + **Express 4**
- **PostgreSQL** (driver `pg`, consultas parametrizadas)
- **Helmet**, **CORS** y **Morgan** (seguridad y logging de producción)
- **GitHub Actions** (pipeline CI/CD)
- **Render / Railway / Neon** (despliegue en la nube)

## 📂 Estructura

```
cafesv-api/
├─ .github/workflows/ci-cd.yml   # Pipeline de integración y despliegue continuo
├─ database/
│  ├─ schema.sql                 # Definición de la tabla fincas
│  └─ seed.sql                   # Datos semilla (fincas reales de El Salvador)
├─ docs/
│  ├─ PLAN-DE-BACKUPS.md         # Plan de respaldos (Markdown)
│  └─ plan-de-backups.html       # Plan de respaldos (documento con descarga a PDF)
├─ src/
│  ├─ config/env.js              # Configuración desde variables de entorno
│  ├─ db/pool.js                 # Pool de conexiones a PostgreSQL
│  ├─ db/init.js                 # Inicializa esquema + datos
│  ├─ controllers/               # Lógica de negocio
│  ├─ routes/                    # Rutas (fincas + health)
│  ├─ middlewares/               # 404 y manejo de errores
│  ├─ app.js                     # App Express (exportable para pruebas)
│  └─ server.js                  # Punto de entrada
├─ tests/                        # Pruebas automatizadas (validación del pipeline)
├─ .env.example                  # Plantilla de variables de entorno
└─ render.yaml                   # Blueprint de infraestructura para Render
```

---

## 🚀 Instalación y ejecución local

**Requisitos:** Node.js 20+ y una base de datos PostgreSQL.

```bash
# 1. Clonar e instalar dependencias
git clone <URL-DEL-REPOSITORIO>
cd cafesv-api
npm ci

# 2. Configurar variables de entorno
cp .env.example .env
# Edita .env con tus credenciales de PostgreSQL

# 3. Crear esquema + cargar datos semilla
npm run db:seed

# 4. Levantar la API
npm run dev        # desarrollo (con recarga automática)
# o
npm start          # producción
```

La API queda en `http://localhost:3000`.

---

## 📡 Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| `GET`  | `/` | Portada con el índice de endpoints. |
| `GET`  | `/health` | **Monitoreo (liveness):** confirma que la API está operativa. |
| `GET`  | `/health/db` | **Monitoreo (readiness):** verifica la conexión a la base de datos. |
| `GET`  | `/api/fincas` | Lista todas las fincas. Filtro opcional: `?region=Apaneca-Ilamatepec`. |
| `GET`  | `/api/fincas/:id` | Devuelve una finca por su id. |
| `POST` | `/api/fincas` | Registra una nueva finca (con validaciones). |

### Ejemplo — crear una finca

```bash
curl -X POST http://localhost:3000/api/fincas \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Finca El Mirador",
    "region": "Chichontepec",
    "municipio": "Verapaz",
    "altitud_msnm": 1200,
    "variedad": "Pacamara",
    "proceso": "natural",
    "notas_cata": "Ciruela y cacao",
    "puntaje_taza": 86.5
  }'
```

---

## 🔐 Variables de entorno

Todas las credenciales se gestionan por variables de entorno; **nunca** se escriben en el código. Ver `.env.example`.

| Variable | Descripción |
|---|---|
| `NODE_ENV` | `development` / `production` / `test`. |
| `PORT` | Puerto de la API. |
| `DATABASE_URL` | Cadena de conexión completa (recomendada en la nube). |
| `PGHOST` `PGPORT` `PGUSER` `PGPASSWORD` `PGDATABASE` | Parámetros individuales (útiles en local). |
| `PGSSL` | `true` en la nube, `false` en local. |

---

## ☁️ Despliegue en la nube (Render)

Este repo incluye `render.yaml` (Infrastructure as Code):

1. En Render, elige **New → Blueprint** y conecta el repositorio.
2. Render crea automáticamente la base de datos y el servicio web.
3. El **Health Check** apunta a `/health`.
4. Copia el **Deploy Hook** del servicio y guárdalo como secreto del repositorio en GitHub: `Settings → Secrets and variables → Actions → RENDER_DEPLOY_HOOK`.

> También funciona en Railway, Google Cloud o Azure exportando las mismas variables de entorno.

---

## 🔄 CI/CD (GitHub Actions)

El pipeline `/.github/workflows/ci-cd.yml` se ejecuta **automáticamente en cada push a `main`**:

1. **`test`** — levanta un PostgreSQL temporal, instala dependencias, valida sintaxis, prepara la BD y corre la suite de pruebas.
2. **`deploy`** — solo si las pruebas pasan y el cambio es en `main`, dispara el despliegue en Render mediante el Deploy Hook.

**Evidencia:** la pestaña **Actions** del repositorio muestra cada ejecución con su ✔️ verde.

---

## 💾 Plan de respaldos

Documentado en [`docs/PLAN-DE-BACKUPS.md`](docs/PLAN-DE-BACKUPS.md) y en el documento con descarga a PDF [`docs/plan-de-backups.html`](docs/plan-de-backups.html). Cubre qué se respalda, con qué frecuencia, dónde se almacena y cómo se recupera ante fallos.

---

## 🧪 Pruebas

```bash
npm test
```

Ejecuta la suite con el runner nativo de Node (`node:test` + `supertest`): monitoreo, manejo de errores 404 y operaciones de la API.

---

## 👥 Autores

- **Javier Arturo García Mineros**
- **Francisco Arcides Canales**

Licencia MIT.
