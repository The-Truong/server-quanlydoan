import { Router } from "express";
import * as accountController from "../controllers/account.controller";
import * as accountValidate from "../validates/account.validate";

const router = Router();

router.post('/register', 
  accountValidate.registerPost, 
  accountController.registerPost);

router.post('/login', 
  accountValidate.loginPost, 
  accountController.loginPost);

router.get('/logout', accountController.logout);

export default router;