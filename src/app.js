// src/app.js
// Servidor principal de la Tienda Virtual
// Integración Continua — Politécnico Grancolombiano

require('dotenv').config();
const express  = require('express');
const cors     = require('cors');
const { testConnection, initDatabase } = require('./database/connection');
const productosRouter = require('./routes/productos');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares ─────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Ruta raíz: información del proyecto ────────────────────
app.get('/', (req, res) => {
  res.json({
    proyecto:  'Tienda Virtual',
    version:   '1.0.0',
    materia:   'Integración Continua — Politécnico Grancolombiano',
    entrega:   'Entrega 1 — Dos contenedores Docker comunicados',
    contenedores: {
      backend:  'Node.js + Express (este servidor)',
      database: 'PostgreSQL',
    },
    endpoints: {
      health:    'GET  /health',
      productos: 'GET  /productos',
      crear:     'POST /productos',
    },
  });
});

// ── Ruta de salud: verifica conexión con la base de datos ───
// Esta ruta es la prueba visual de que los dos contenedores
// están comunicados entre sí
app.get('/health', async (req, res) => {
  try {
    const { pool } = require('./database/connection');
    await pool.query('SELECT 1'); // Consulta mínima para verificar conexión

    res.json({
      ok:        true,
      status:    '✓ Sistema operativo',
      backend:   'Node.js corriendo correctamente',
      database:  '✓ PostgreSQL conectado y respondiendo',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(503).json({
      ok:       false,
      status:   'X Error en el sistema',
      database: 'X No se pudo conectar a PostgreSQL',
      error:    error.message,
    });
  }
});

// ── Rutas de módulos ────────────────────────────────────────
app.use('/productos', productosRouter);

// ── Ruta no encontrada ──────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ ok: false, mensaje: 'Ruta no encontrada' });
});

// ── Iniciar servidor ────────────────────────────────────────
app.listen(PORT, async () => {
  console.log('─────────────────────────────────────────');
  console.log('  TIENDA VIRTUAL — Entrega 1');
  console.log(`  Servidor corriendo en puerto ${PORT}`);
  console.log('─────────────────────────────────────────');

  // Intentar conectar a la base de datos al arrancar
  await testConnection();
  await initDatabase();
});

module.exports = app; // Exportar para los tests
