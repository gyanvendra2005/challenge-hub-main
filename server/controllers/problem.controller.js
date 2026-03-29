import prisma from "../lib/prisma.js";

// GET ALL PROBLEMS
export const getAllProblems = async (req, res) => {
  try {
    const problems = await prisma.problem.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json({
      success: true,
      count: problems.length,
      data: problems,
    });
  } catch (error) {
    console.error("Error fetching problems:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch problems",
    });
  }
};

// GET SINGLE PROBLEM
export const getProblemById = async (req, res) => {
  try {
    const { id } = req.params;

    const problem = await prisma.problem.findUnique({
      where: { id },
      include: {
        // testcases: true,
      },
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    res.json({
      success: true,
      data: problem,
    });
  } catch (error) {
    console.error("Error fetching problem:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch problem",
    });
  }
};