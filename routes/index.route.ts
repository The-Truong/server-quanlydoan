import { Router } from "express";
import accountRoutes from './account.route';
import categoryRoutes from './category.route';
import authRoutes from './auth.route';
const router = Router();

router.use('/account', accountRoutes);
router.use('/category', categoryRoutes);
router.use('/auth', authRoutes);

export default router;