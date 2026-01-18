import express from "express";
import {
	addNewCategory,
	allCategory,
	updateCategory,
} from "../controller/category.controller.js";
import { authMiddleWare } from "../middleware/auth.middleware.js";
const router = express.Router();

router.post("/add", authMiddleWare, addNewCategory);
router.post("/update", authMiddleWare, updateCategory);
router.get("/get-all-category", authMiddleWare, allCategory);

export default router;
