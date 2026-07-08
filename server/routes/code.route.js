import express from "express";
import {submitCode} from "../controllers/code.controller.js";

const router = express.Router();

// router.post("/runs", runCode);
router.post("/submit", submitCode);

export default router;
