import express from "express";
import {
	addNewCategory,
	allCategory,
	deleteCategory,
	updateCategory,
} from "../controller/category.controller.js";
import { authMiddleWare } from "../middleware/auth.middleware.js";
const router = express.Router();

router.post("/add", authMiddleWare, addNewCategory);
router.put("/update/:id", authMiddleWare, updateCategory);
router.delete("/delete/:id", authMiddleWare, deleteCategory);
router.get("/get-all-category", authMiddleWare, allCategory);

export default router;
