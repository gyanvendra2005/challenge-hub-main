import express from "express";
import {
  getAllProblems,
  getProblemById,
} from "../controllers/problem.controller.js";

const router = express.Router();

// GET /api/problems
router.get("/", getAllProblems);

// GET /api/problems/:id
router.get("/:id", getProblemById);

export default router;