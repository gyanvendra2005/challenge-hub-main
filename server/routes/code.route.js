// import express from "express";
// import { runCode, submitCode } from "../controllers/code.controller.js";

// const router = express.Router();

// router.post("/run", runCode);
// router.post("/submit", submitCode);

// export default router;

import express from "express";
import { runCode, submitCode } from "../controllers/code.controller.js";

const router = express.Router();

router.post("/run", runCode);
router.post("/submit", submitCode);

export default router;