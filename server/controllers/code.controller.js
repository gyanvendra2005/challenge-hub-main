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
import axios from "axios";
import { judge0 } from "../services/judge0.api.js";
import prisma from "../lib/prisma.js";

export const submitCode = async (req, res) => {
  const { source_code, language_id, stdin, expected_output } = req.body;
  console.log("submitCode called with:", { source_code, language_id, stdin, expected_output });
  const Submitresponse = await judge0.post("/submissions", {
    source_code: source_code,
    language_id: language_id,
    stdin,
    expected_output,
  });
   console.log(Submitresponse.data);
   
    const response = await judge0.get(`/submissions/${Submitresponse.data.token}`);
    const submission = await  prisma.SolvedProblem.create({
      data: {
        userId: "234aaa4d-bd6d-44e3-8d5a-9cddf60bc041",
        problemId: "1",
        // firstAcceptedSubmissionId: "1",
        // code: source_code,
        // language: language_id,
        // status: response.data.status.description,
        // output: response.data.stdout,
        // expectedOutput: response.data.expected_output,
        // error: response.data.stderr,
        // compileOutput: response.data.compile_output,
      }
    })
    console.log(response.data);
    console.log();
    

  return response.data;
}