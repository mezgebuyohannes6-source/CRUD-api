import { getAllTasks, getTaskById, createTask, updateTask, deleteTask } from '../taskService';
import prisma from '../../db';
import { title } from 'node:process';

jest.mock('../../db', () => ({
    task: {
        findMany: jest.fn(),
        findUnique:jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete:jest.fn(),
    },
}));
beforeEach(() => {
  jest.resetAllMocks();
});

describe('taskService.getAllTasks', () => {
    it('shoild return all task', async () =>{
        const mockTasks = [
            {id: 1, title: 'Task one', status: 'pending', createdAt: new Date()},
            {id: 2, title: 'Task two', status: 'pending', createdAt: new Date()},
        ];
        (prisma.task.findMany as jest.Mock).mockResolvedValue(mockTasks);

        const result = await getAllTasks();

        expect(result).toEqual(mockTasks);
        expect(prisma.task.findMany).toHaveBeenCalled();
    });
});

describe('taskService.getTaskbyId', () => {
    it('should return the task when it exist', async () => {
       const mockTask = { id: 1, title: 'Test task', status: 'pending', createdAt: new Date() };
       (prisma.task.findUnique as jest.Mock).mockResolvedValue(mockTask);

       const result = await getTaskById(1);

       expect(result).toEqual(mockTask);
       expect(prisma.task.findUnique).toHaveBeenCalledWith({ where: { id: 1 } });

    });
    it('should return null when the task does not exist', async () => {
        (prisma.task.findUnique as jest.Mock).mockResolvedValue(null);
        
        const result = await getTaskById(999);
        expect(result).toBeNull();

    });
});

describe('taskService.createTask', () => {
    it('should create a task and return it', async () => {
const mockTask = {id: 1, title: 'Test task', status: 'pending', createdAt: new Date() };
(prisma.task.create as jest.Mock).mockResolvedValue(mockTask);

const result = await createTask({ title: 'Test task' });

expect (result).toEqual(mockTask);
expect(prisma.task.create).toHaveBeenCalledWith({ data: { title: 'Test task' } });


});

});

describe('taskService.updateTask', () => {
  it('should update the task when it exist', async () => {
    const existingTask = { id: 1, title: 'Old title', status: 'pending', createdAt: new Date() };
    const updatedTask = { ...existingTask, status: 'done' };

    (prisma.task.findUnique as jest.Mock).mockResolvedValue(existingTask);
    (prisma.task.update as jest.Mock).mockResolvedValue(updatedTask);

    const result = await updateTask(1, { status: 'done' });

    expect(result).toEqual(updatedTask);
    expect(prisma.task.update).toHaveBeenCalledWith({ where: { id: 1 }, data: { status: 'done' } });
  });

  it('should return null when the task is not found or exist', async () => {
    (prisma.task.findUnique as jest.Mock).mockResolvedValue(null);

    const result = await updateTask(999, { status: 'done' });

    expect(result).toBeNull();
    expect(prisma.task.update).not.toHaveBeenCalled();
  });
});

describe('taskService.deleteTask', () => {
    it('should delete the task when it exists', async () => {
       
        const existingTask = { id: 1, title: 'Test to delete', status: 'pending', createdAt: new Date() };
            
        (prisma.task.findUnique as jest.Mock).mockResolvedValue(existingTask);
        (prisma.task.delete as jest.Mock).mockResolvedValue(existingTask);

        const result = await deleteTask(1);

        expect(result).toEqual(existingTask);
        expect(prisma.task.delete).toHaveBeenCalledWith({ where: { id: 1 } });


    });
    it('should return null when the task is not exist', async () => {
        (prisma.task.findUnique as jest.Mock).mockResolvedValue(null);

        const result = await deleteTask(999);

        expect(result).toBeNull();
        expect(prisma.task.delete).not.toHaveBeenCalled();

    });
});


