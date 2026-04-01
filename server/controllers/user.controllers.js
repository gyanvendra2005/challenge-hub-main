import prisma from "../lib/prisma.js";

export const getProfile = async (req, res) => {
  try {
    const userId = req.userId;
    console.log(userId);
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        lastLogin: true,
        currentStreak: true,
        longestStreak: true,
      },
    });
    console.log(user);
    res.json(user);
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ error: "Failed to fetch user profile" });
  }
};

export const updateProfileSkills = async (req, res) => {
  try {
    const userId = req.userId;
    const { skills } = req.body;
    console.log(userId, skills);
    if (!skills) {
      return res.status(400).json({ error: "Skills are required" });
    }
    const response = await prisma.user.update({
      where: { id: userId },
      data: {
        skills: {
          push: skills,
        },
      },
    });
    console.log(response);
    res.json({
      message: "Skills updated successfully",
      skills: response.skills,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to update skills" });
  }
};
