import { Request, Response, NextFunction} from 'express';
import * as taskService from '../services/taskService';
import { createTaskSchema, updateTaskSchema } from '../validators/taskValidator';
import logger from '../logger';
import { AppError } from '../errors/AppError';

export const getTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tasks = await taskService.getAllTasks();
    res.status(200).json(tasks);
  } catch (err) {
   next(err);
    /* // to implement the logger instead of console.log(...)
    logger.error(`Failed to fetch tasks: ${err}`)
    res.status(500).json({ error: "Failed to fetch tasks" });*/
  }
};

export const getTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    const task = await taskService.getTaskById(id);
    if (!task) {
      throw new AppError(" Task not found", 404);
    }
    res.status(200).json(task);
  } catch (err) {
    next(err);
    /*logger.error(`Failed to fetch task: ${err}`);
    res.status(500).json({ error: "Failed to fetch task" });*/
  }
};

export const createTask = async (req: Request, res: Response, next: NextFunction) => {
  /*const result = createTaskSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.flatten() });
  }*/
  try {
    const task = await taskService.createTask(req.body);
    res.status(201).json(task);
  } catch (err) {
    next(err);
    /*logger.error(`Failed to create task: ${err}`);
    res.status(500).json({ error: "Failed to create task" });*/
  }
};

export const updateTask = async (req: Request, res: Response, next: NextFunction) => {
  /* const result = updateTaskSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.flatten() });
  }*/
  try {
    const id = Number(req.params.id);
    const task = await taskService.updateTask(id, req.body);
    if (!task){
     throw new AppError("Task not found", 404);
    }
    res.status(200).json(task);
  } catch (err) {
   next(err);
    /* logger.error(`Failed to update task: ${err}`);
    res.status(500).json({ error: "Failed to update task" });*/
  }
};

export const deleteTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    const task = await taskService.deleteTask(id);
   if (!task) {
   throw new AppError("Task not found", 404);
   }
    res.status(200).json({ message: "Task deleted" });
  } catch (err) {
    next(err);
    /*logger.error(`Failed to delete task: ${err}`);
    res.status(500).json({ error: "Failed to delete task" });*/
  }
};