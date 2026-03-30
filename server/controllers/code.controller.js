// import { runJudge0 } from "../services/judge0.api.js";
// import prisma from "../lib/prisma.js";

// // RUN (custom input)
// export const runCode = async (req, res) => {
//   try {
//     const { code, language, input } = req.body;

//     const result = await runJudge0(code, language, input);

//     res.json({
//       output: result.stdout || result.stderr || result.compile_output,
//     });
//   } catch (err) {
//     res.status(500).json({ error: "Run failed" });
//   }
// };

// //  SUBMIT (test cases)
// export const submitCode = async (req, res) => {
//   try {
//     const { code, language, problemId } = req.body;
//     console.log(language,problemId);
    

//     const testcases = await prisma.testCase.findMany({
//       where: { problemId },
//     });

//     for (let tc of testcases) {
//       const result = await runJudge0(code, 54, tc.input);

//       const output = (result.stdout || "").trim();

//       if (output !== tc.output.trim()) {
//         return res.json({
//           status: "Wrong Answer",
//           failedInput: tc.input,
//           expected: tc.output,
//           got: output,
//         });
//       }
//     }

//     res.json({ status: "Accepted" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
// };
// }
import { runPiston } from "../services/judge0.api.js";
import prisma from "../lib/prisma.js";

// 🔹 RUN (custom input)
export const runCode = async (req, res) => {
  try {
    const { code, language, input } = req.body;

    const result = await runPiston(code, language, input);

    res.json({
      output: result.output,
      stderr: result.stderr,
    });
  } catch (err) {
    res.status(500).json({ error: "Run failed" });
  }
};

// 🔥 SUBMIT (test cases)
export const submitCode = async (req, res) => {
  try {
    const { code, language, problemId } = req.body;

    const testcases = await prisma.testCase.findMany({
      where: { problemId },
    });

    for (let tc of testcases) {
      const result = await runPiston(code, language, tc.input);

      const output = (result.output || "").trim();

      if (output !== tc.output.trim()) {
        return res.json({
          status: "Wrong Answer",
          input: tc.input,
          expected: tc.output,
          got: output,
        });
      }
    }

    res.json({ status: "Accepted" });
  } catch (err) {
    res.status(500).json({ error: "Submit failed" });
  }
};