// src/app.test.js
// Pruebas automatizadas básicas — Entrega 1
// Estas pruebas corren automáticamente en el pipeline de GitHub Actions

const request = require('supertest');
const app     = require('./app');

// ── Suite de pruebas del servidor ───────────────────────────
describe('Tienda Virtual — API', () => {

  // Prueba 1: La ruta raíz responde correctamente
  test('GET / retorna información del proyecto', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('proyecto');
    expect(res.body).toHaveProperty('entrega');
  });

  // Prueba 2: Ruta no encontrada retorna 404
  test('GET /ruta-inexistente retorna 404', async () => {
    const res = await request(app).get('/ruta-inexistente');
    expect(res.statusCode).toBe(404);
  });

  // Prueba 3: El servidor acepta JSON correctamente
  test('El servidor acepta Content-Type application/json', async () => {
    const res = await request(app)
      .post('/productos')
      .set('Content-Type', 'application/json')
      .send({ nombre: '', precio: '' });
    // Debe responder (aunque sea error de validación, no error de servidor)
    expect(res.statusCode).toBeLessThan(500);
  });
});
