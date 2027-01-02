import { Router } from "express";
import accountRoutes from './account.route';
import categoryRoutes from './category.route';
import authRoutes from './auth.route';
import { verifyToken } from "../middlewares/admin/auth.middleware";
const router = Router();

router.use('/account', accountRoutes);
router.use('/auth', authRoutes);
router.use('/category', verifyToken, categoryRoutes);

export default router;