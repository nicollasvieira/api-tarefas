import { Router } from "express";
import { enrollUser, getEnrollments } from "../controllers/enrollmentController.js";

const router = Router();

router.post("/", enrollUser);
router.get("/", getEnrollments);

export default router;