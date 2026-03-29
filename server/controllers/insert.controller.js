import prisma from "../lib/prisma.js";

// POST to insert many data

export const insertManyProblems = async (req, res) => {
  try {
    const problemsData = req.body; // Expecting an array of problem objects
    const insertedProblems = await prisma.problem.createMany({
        data: problemsData,
        skipDuplicates: true
    });

    res.status(201).json({
        success: true,
        count: insertedProblems.count,
        data: insertedProblems,
    });
  } catch (error) {
    console.error("Error inserting problems:", error);
    res.status(500).json({
        success: false,
        message: "Failed to insert problems",
    });
  } 
};