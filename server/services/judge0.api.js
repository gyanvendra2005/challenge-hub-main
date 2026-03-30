// import axios from "axios";
// import dotenv from "dotenv";

// dotenv.config();

// const API_KEY = process.env.JUDGE0_API_KEY;
// const BASE_URL = process.env.JUDGE0_URL;

// const languageMap = {
//   cpp: 54,
//   python: 71,
//   java: 62,
// };

// export const runJudge0 = async (code, language, input) => {
//   // Step 1: submit
//   try {
//     console.log(language);
  
//   console.log("in service",54);
  
//   const submission = await axios.post(
//     "https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=false",
//     {
//       source_code: code,
//       language_id: 54,
//       stdin: input,
//     },
//     {
//       headers: {
//         "X-RapidAPI-Key": API_KEY,
//         "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
//       },
//     }
//   );

//   const token = submission.data.token;

//   // Step 2: poll
//   while (true) {
//     const res = await axios.get(
//       `https://judge0-ce.p.rapidapi.com/submissions/${token}?base64_encoded=false`,
//       {
//         headers: {
//           "X-RapidAPI-Key": API_KEY,
//           "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
//         },
//       }
//     );

//     if (res.data.status.id >= 3) return res.data;
//   }
// }
//     catch (err) {
//         console.error("Judge0 ERROR:", err.response?.data || err.message);
//     }
// };

import axios from "axios";

export const runPiston = async (code, language, input = "") => {
  console.log("inside service");
  
  try {
    const res = await axios.post(
      "https://emkc.org/api/v2/piston/execute",
      {
        language: language,
        version: "*",
        files: [
          {
            content: code,
          },
        ],
        stdin: input,
      }
    );

    return res.data.run;
  } catch (err) {
    console.error("Piston Error:", err.response?.data || err.message);
    throw err;
  }
};