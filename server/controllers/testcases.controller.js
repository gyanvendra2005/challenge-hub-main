import prisma from "../lib/prisma.js";

// GET  2 TEST CASES FOR A PROBLEM
export const getProblemTestCases = async (req, res) => {
  try {
    console.log("hi");
    
    const { id } = req.params;
    const testCases = await prisma.testCase.findMany({
      where: {
        problemId: id,
      },
      take: 2,
    });
    console.log(testCases);
    res.json({ data: testCases });
  } catch (error) {
    console.error("Error fetching test cases:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
