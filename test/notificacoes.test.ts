import request from 'supertest';
import express from 'express';
import router from '../src/routes';

const app = express();
app.use(express.json());
app.use(router);

describe('GET /notificacoes/:cep', () => {
  it('returns 400 for invalid cep', async () => {
    const res = await request(app).get('/notificacoes/123');
    expect(res.status).toBe(400);
  }, 10000);
});
