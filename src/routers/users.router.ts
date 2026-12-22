import { Router} from "express";
import { findAllUsers} from "../controllers/users.controllers.js";

export const usersRouter = Router();
usersRouter.get('/', findAllUsers);

export default usersRouter;