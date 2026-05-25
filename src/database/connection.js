// src/database/connection.js
// Módulo de conexión a PostgreSQL usando el driver 'pg'

const { Pool } = require('pg');
require('dotenv').config();

// Pool de conexiones: reutiliza conexiones eficientemente
const pool = new Pool({
  host:     process.env.DB_HOST     || 'db',
  port:     process.env.DB_PORT     || 5432,
  database: process.env.DB_NAME     || 'tienda_db',
  user:     process.env.DB_USER     || 'admin',
  password: process.env.DB_PASSWORD || 'admin123',
});

// Función para verificar que la conexión es exitosa
const testConnection = async () => {
  try {
    const client = await pool.connect();
    console.log('Conexión a PostgreSQL exitosa');
    client.release(); // Liberar el cliente de vuelta al pool
  } catch (error) {
    console.error('Error conectando a PostgreSQL:', error.message);
    // Reintenta cada 5 segundos (útil cuando Docker levanta los contenedores)
    setTimeout(testConnection, 5000);
  }
};

// Función para inicializar las tablas si no existen
const initDatabase = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS productos (
        id          SERIAL PRIMARY KEY,
        nombre      VARCHAR(100) NOT NULL,
        descripcion TEXT,
        precio      DECIMAL(10,2) NOT NULL,
        stock       INTEGER DEFAULT 0,
        creado_en   TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('Tabla "productos" lista');
  } catch (error) {
    console.error('Error inicializando base de datos:', error.message);
  }
};

module.exports = { pool, testConnection, initDatabase };
