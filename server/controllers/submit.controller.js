import { judge0 } from "./judge0.service";

export async function submitCode({
  code,
  languageId,
  input,
  expectedOutput,
}) {
  const Submitresponse = await judge0.post("/submissions", {
    source_code: code,
    language_id: languageId,
    stdin: input,
    expected_output: expectedOutput,
  });
    const response = await judge0.get(`/submissions/${Submitresponse.data.token}`);

  return response.data;
}