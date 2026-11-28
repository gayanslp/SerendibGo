import express from "express";
import {
  getDestinations,
  generateTravelPlan,
  checkFairFare,
  getSurvivalCard,
} from "../controllers/tourismController.js";

const router = express.Router();

router.get("/destinations", getDestinations);
router.post("/plan", generateTravelPlan);
router.post("/fare-check", checkFairFare);
router.get("/survival-card", getSurvivalCard);

export default router;