import express from "express";
import { getProfile } from "../controllers/user.controllers.js";
import { updateProfileSkills } from "../controllers/user.controllers.js";
const router = express.Router();

// GET /api/profile
router.get("/", getProfile);

// POST /api/skills
router.post("/", updateProfileSkills); 

export default router;