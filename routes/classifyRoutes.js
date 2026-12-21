import { Router } from "express";
import { classifyTextController } from "../controllers/classifyController.js";
const router = Router();


router.post("/classify", classifyTextController);

export default router;