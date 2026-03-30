import express from "express";
import {
  getAllProblems,
  getProblemById,
} from "../controllers/problem.controller.js";
import { getProblemTestCases } from "../controllers/testcases.controller.js";


const router = express.Router();

// GET /api/problems
router.get("/", getAllProblems);

// GET /api/problems/:id
router.get("/:id", getProblemById);

// GET /api/problems/:id/testcases
router.get("/:id/testcases", getProblemTestCases); 

export default router;