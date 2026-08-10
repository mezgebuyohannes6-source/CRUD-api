import request from 'supertest';
import app from '../index';
import prisma from '../db';

jest.mock('../db', () => ({
  task: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
  $disconnect: jest.fn(),
}));

describe('Task API integration tests', () => {
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('POST /tasks should create a new task', async () => {
    const mockTask = { id: 1, title: 'Integration test task', status: 'pending', createdAt: new Date() };
    (prisma.task.create as jest.Mock).mockResolvedValue(mockTask);

    const response = await request(app)
      .post('/tasks')
      .send({ title: 'Integration test task' });

    expect(response.status).toBe(201);
    expect(response.body.title).toBe('Integration test task');
    expect(response.body.status).toBe('pending');
  });

  it('POST /tasks with invalid data should return 400', async () => {
    const response = await request(app)
      .post('/tasks')
      .send({ title: '' });

    expect(response.status).toBe(400);
  });

  it('GET /tasks/:id should return 404 for non-existent task', async () => {
    (prisma.task.findUnique as jest.Mock).mockResolvedValue(null);

    const response = await request(app).get('/tasks/999999');

    expect(response.status).toBe(404);
  });
});
