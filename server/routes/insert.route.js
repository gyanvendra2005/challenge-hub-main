import express from "express";
import { insertManyProblems } from "../controllers/insert.controller.js";

const router = express.Router();

// post to insert data
router.post("/", insertManyProblems);


export default router;