import { Router } from "express";
import { recommendInternships,getInternships } from "../controllers/intershipController.js";
const router = Router();

router.post("/recommend", recommendInternships);
router.get("/",getInternships)

export default router