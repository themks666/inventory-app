import express from "express";

import { authMiddleWare } from "../middleware/auth.middleware.js";
import {
	addNewSupplier,
	allSupplier,
	deleteSupplier,
	updateSupplier,
} from "../controller/supplier.controller.js";
const router = express.Router();

router.post("/add", authMiddleWare, addNewSupplier);
router.put("/update/:id", authMiddleWare, updateSupplier);
router.delete("/delete/:id", authMiddleWare, deleteSupplier);
router.get("/get-all-supplier", authMiddleWare, allSupplier);

export default router;
