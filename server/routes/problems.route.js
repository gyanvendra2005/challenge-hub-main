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

 router.get("/solved", async (req, res) => {try {
    console.log("Fetching solved problems for user:", req.user);
 const userId = req.user.id; // Assuming you have user authentication and the user ID is available in req.user
    cosole.log("User ID:", userId);
    const solvedProblems = await prisma.solvedProblem.findMany({
        where: { userId },
        include: {
            problem: true, 
        },
    });
    console.log(solvedProblems);
    res.status(200).json({ solvedProblems });
  } catch (error) {
    console.error("Error fetching solved problems:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;