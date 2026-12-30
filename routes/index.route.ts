import { Router } from "express";
import accountRoutes from './account.route';
import authRoutes from './auth.route';
const router = Router();

router.use('/account', accountRoutes);
router.use('/auth', authRoutes);

export default router;