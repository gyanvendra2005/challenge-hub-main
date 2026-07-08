import prisma from "../lib/prisma";

export default solvedProblems = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    const 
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
}
