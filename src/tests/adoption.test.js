const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');

describe('Tests funcionales - Adoption Router', () => {

  beforeAll(async () => {
    await mongoose.connect('mongodb://localhost:27017/backend3_test');
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  });

  test('GET /api/adoptions - debe devolver todas las adopciones', async () => {
    const response = await request(app).get('/api/adoptions');

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('success');
    expect(Array.isArray(response.body.payload)).toBe(true);
  });

  test('POST /api/adoptions - debe crear una adopción', async () => {
    const adoptionMock = {
      userId: '64b000000000000000000001',
      petId: '64b000000000000000000002'
    };

    const response = await request(app)
      .post('/api/adoptions')
      .send(adoptionMock);

    expect(response.statusCode).toBe(201);
    expect(response.body.status).toBe('success');
    expect(response.body.payload).toHaveProperty('_id');
  });

  test('POST /api/adoptions - debe fallar si faltan datos', async () => {
    const response = await request(app)
      .post('/api/adoptions')
      .send({});

    expect(response.statusCode).toBe(400);
    expect(response.body.status).toBe('error');
  });

});
