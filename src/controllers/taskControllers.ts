import { Request, Response, NextFunction} from 'express';
import * as taskService from '../services/taskService';
import { createTaskSchema, updateTaskSchema } from '../validators/taskValidator';
import logger from '../logger';
import { AppError } from '../errors/AppError';
import { parseId } from '../utils/parseId';

export const getTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tasks = await taskService.getAllTasks();
    res.status(200).json(tasks);
  } catch (err) {
   next(err);
   
  }
};

export const getTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseId(req.params.id);
    const task = await taskService.getTaskById(id);
    if (!task) {
      throw new AppError(" Task not found", 404);
    }
    res.status(200).json(task);
  } catch (err) {
    next(err);
 
  }
};

export const createTask = async (req: Request, res: Response, next: NextFunction) => {

  try {
    const task = await taskService.createTask(req.body);
    res.status(201).json(task);
  } catch (err) {
    next(err);
   
  }
};

export const updateTask = async (req: Request, res: Response, next: NextFunction) => {

  try {
    const id = parseId(req.params.id);
    const task = await taskService.updateTask(id, req.body);
    if (!task){
     throw new AppError("Task not found", 404);
    }
    res.status(200).json(task);
  } catch (err) {
   next(err);
   
  }
};

export const deleteTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseId(req.params.id);
    const task = await taskService.deleteTask(id);
   if (!task) {
   throw new AppError("Task not found", 404);
   }
    res.status(200).json({ message: "Task deleted" });
  } catch (err) {
    next(err);
  
  }
};