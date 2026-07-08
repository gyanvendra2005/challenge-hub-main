import express from "express";
import prisma from "../lib/prisma.js";
import jwt from "jsonwebtoken";

const router = express.Router();

// GET /api/solved/:problemId
router.get("/:problemId", async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const decoded = jwt.verify(token, "secretkey");
    const userId = decoded.userId;
    const problemId = req.params.problemId;
    const isSolved = await prisma.solvedProblem.findUnique({
        where: {
            userId_problemId: {
                userId: userId,
                problemId: problemId
            }
        }
    });
    res.status(200).json({ isSolved: !!isSolved });
  } catch (error) {
    console.error("Error checking if problem is solved:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/solvedproblems
router.get("/", async (req, res) => {
  try {
    console.log("Fetching solved problems for user:", );
    const token = req.headers.authorization?.split(" ")[1];
    const decoded = jwt.verify(token, "secretkey");
        const userId = decoded.userId;
    console.log("User ID:", userId);
    const solvedProblems = await prisma.solvedProblem.findMany({
        where: {
             userId:"234aaa4d-bd6d-44e3-8d5a-9cddf60bc041"
            },
        select: {
    problemId: true,
  },
    });
    const solvedProblemsWithDetails = await prisma.solvedProblem.findMany({
        where: {
             userId:"234aaa4d-bd6d-44e3-8d5a-9cddf60bc041"
            },
        include: {
            problem: true, 
        },
    });
    console.log("after");
    
    console.log(solvedProblemsWithDetails);
    res.status(200).json({ solvedProblems: solvedProblemsWithDetails });
  } catch (error) {
    console.error("Error fetching solved problems:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});
export default router;