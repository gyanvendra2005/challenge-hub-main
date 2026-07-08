import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import prisma from "./lib/prisma.js";
import problemRoutes from "./routes/problems.route.js";
import insertRoutes from "./routes/insert.route.js";
import aiRoutes from "./routes/openrouter.route.js";
import signupRoutes from "./routes/signup.route.js";
import signinRoutes from "./routes/signin.route.js";
import {authMiddleware} from "./middlerwares/user.middler.js";
import userRoutes from "./routes/user.route.js";
import runCode from "./routes/code.route.js";
import solvedRoutes from "./routes/solved.route.js";
import submission from "./routes/submission.route.js"
// import  submitCode  from "./controllers/code.controller.js";

const app = express();
const PORT = process.env.PORT || 5000;

// middeleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.status(200).send("All systems operational");
});
// submit code route
app.use("/api/code", runCode );
// routes

app.use("/api/problems", problemRoutes);
app.use("/api/insert", insertRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/signup", signupRoutes);
app.use("/api/signin", signinRoutes);
app.use("/api/profile", authMiddleware, userRoutes);
app.use("/api/skills", authMiddleware, userRoutes);
app.use("/api/solved", authMiddleware, solvedRoutes );
app.use("/api/submissions",authMiddleware, submission );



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