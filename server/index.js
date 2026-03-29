import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import prisma from "./lib/prisma.js";
import problemRoutes from "./routes/problems.route.js";
import insertRoutes from "./routes/insert.route.js";
import aiRoutes from "./routes/openrouter.route.js";

const app = express();
const PORT = process.env.PORT || 5000;

// middeleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.status(200).send("All systems operational");
});

// routes

app.use("/api/problems", problemRoutes);
app.use("/api/insert", insertRoutes);
app.use("/api/ai", aiRoutes);


// db test route
app.get("/test", async (req, res) => {
  try {
    const users = await prisma.problem.findMany();

    console.log(users);

    res.status(202).json({
      users,
      message: "Data fetched successfully",
    });
  } catch (err) {
    console.error("ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

// listein
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});