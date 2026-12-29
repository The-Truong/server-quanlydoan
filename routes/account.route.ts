import { Router } from "express";
import * as accountController from "../controllers/account.controller";
const router = Router();

router.post('/register', accountController.registerPost);

export default router;