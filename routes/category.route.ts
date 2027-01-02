import { Router } from "express";
import { storage } from "../helpers/cloudinary.helper";
import multer from "multer";
import * as categoryController from '../controllers/category.controller';

const router = Router();

const upload = multer({ storage: storage });

router.get('/create', categoryController.create);

router.post('/create',
  upload.single('avatar'),
  categoryController.createPost);

router.get('/list', categoryController.list);

router.get('/edit/:id', categoryController.edit);

router.patch('/edit/:id',
  upload.single('avatar'),
  categoryController.editPatch);

router.patch('/delete/:id', categoryController.deletePatch);

router.patch('/change-multi', categoryController.changeMultiPatch);
export default router;