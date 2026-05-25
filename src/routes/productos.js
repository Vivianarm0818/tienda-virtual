// src/routes/productos.js
// Rutas CRUD básicas para el módulo de productos

const express = require('express');
const router  = express.Router();
const { pool } = require('../database/connection');

// ── GET /productos ──────────────────────────────────────────
// Retorna todos los productos de la base de datos
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM productos ORDER BY creado_en DESC'
    );
    res.json({
      ok: true,
      total: result.rowCount,
      productos: result.rows,
    });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: error.message });
  }
});

// ── POST /productos ─────────────────────────────────────────
// Crea un nuevo producto
router.post('/', async (req, res) => {
  const { nombre, descripcion, precio, stock } = req.body;

  if (!nombre || !precio) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Los campos nombre y precio son obligatorios',
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO productos (nombre, descripcion, precio, stock)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [nombre, descripcion, precio, stock || 0]
    );
    res.status(201).json({ ok: true, producto: result.rows[0] });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: error.message });
  }
});

// ── GET /productos/:id ──────────────────────────────────────
// Retorna un producto por su ID
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM productos WHERE id = $1',
      [req.params.id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
    }
    res.json({ ok: true, producto: result.rows[0] });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: error.message });
  }
});

// ── DELETE /productos/:id ───────────────────────────────────
// Elimina un producto por su ID
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM productos WHERE id = $1 RETURNING *',
      [req.params.id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
    }
    res.json({ ok: true, mensaje: 'Producto eliminado', producto: result.rows[0] });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: error.message });
  }
});

module.exports = router;
