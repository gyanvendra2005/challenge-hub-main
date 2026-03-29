import express from "express";
import { explainCode } from "../controllers/ai.openrouter.js";
import { giveHints } from "../controllers/ai.openrouter.js";
import { findBugs } from "../controllers/ai.openrouter.js";

const router = express.Router();

// POST /api/ai/explain
router.post("/explain", explainCode);
// POST /api/ai/hints
router.post("/hints", giveHints);
//  POST /api/ai/bugs
router.post("/bugs", findBugs);


export default router;