import { createTask } from '../taskService';
import prisma from '../../db';

jest.mock('../../db', () => ({
    task: {
        create: jest.fn(),
    },
}));
describe('taskService.createTask', () => {
    it('should create a task and return it', async () => {
const mockTask = {id: 1, title: 'Test task', status: 'pending', createdAt: new Date() };
(prisma.task.create as jest.Mock).mockResolvedValue(mockTask);

const result = await createTask({ title: 'Test task' });

expect (result).toEqual(mockTask);
expect(prisma.task.create).toHaveBeenCalledWith({ data: { title: 'Test task' } });


});

});