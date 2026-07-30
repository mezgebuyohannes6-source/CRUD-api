import { Router } from 'express';
import * as taskController from '../controllers/taskControllers';
import { validate } from '../middleware/validate';
import { createTaskSchema, updateTaskSchema } from '../validators/taskValidator';

const router = Router();

router.get('/', taskController.getTasks);
router.get('/:id', taskController.getTask);
router.post('/', validate(createTaskSchema), taskController.createTask);
router.put('/:id',validate(updateTaskSchema), taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

export default router;