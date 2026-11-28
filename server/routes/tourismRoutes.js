import express from "express";
import {
  getDestinations,
  getDestinationById,
  getDestinationAccessibility,
  getServices,
  generateTravelPlan,
  getItineraryById,
  checkFairFare,
  getSurvivalCard,
  chatAssistant,
} from "../controllers/tourismController.js";

const router = express.Router();

// Destinations
router.get("/destinations", getDestinations);
router.get("/destinations/:id", getDestinationById);
router.get("/destinations/:id/accessibility", getDestinationAccessibility);

// Local Services
router.get("/services", getServices);

// AI Travel Planner (supports both /plan and /itineraries/generate)
router.post("/plan", generateTravelPlan);
router.post("/itineraries/generate", generateTravelPlan);
router.get("/itineraries/:id", getItineraryById);

// Fair Fare & Anti-Scam
router.post("/fare-check", checkFairFare);

// Emergency & Survival Card
router.get("/survival-card", getSurvivalCard);

// AI Assistant
router.post("/assistant/chat", chatAssistant);

export default router;
