import { Router } from "express";
import { storage } from "../helpers/cloudinary.helper";
import { verifyToken } from "../middlewares/admin/auth.middleware";
import multer from "multer";
import * as categoryController from '../controllers/category.controller';

const router = Router();

const upload = multer({ storage: storage });

router.get('/create', categoryController.create);

router.post('/create',
  verifyToken,
  upload.single('avatar'),
  categoryController.createPost);

export default router;