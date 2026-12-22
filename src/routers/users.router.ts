import { Router } from 'express';
import { findAllUsers, findById } from '../controllers/users.controllers.js';

const userRouter = Router();

userRouter.get('/', findAllUsers);
userRouter.get('/:id', findById);

export default userRouter;