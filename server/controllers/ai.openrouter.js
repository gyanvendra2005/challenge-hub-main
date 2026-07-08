import { callAI } from "../services/openrouter.ai.js";


// Controller to explain code using OpenRouter AI 
export const explainCode = async (req, res) => {
  try {
    const {code} = req.body;
    console.log(code);
    

    const prompt = [
      {
        role: "system",
        content:
          "You are a coding mentor. Explain code simply with time complexity in 3 sentences and if there is in any error, please high light it.",
      },
      {
        role: "user",
        content: `Explain this code:\n\n${code}`,
      },
    ];

    const result = await callAI(prompt);

    res.json({
      success: true,
      explanation: result,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Controller to give 3 hints OpenRouter AI
export const giveHints = async (req, res) => {
  try {
    const {code} = req.body;
    console.log(code);
    

    const prompt = [
      {
        role: "system",
        content:
          "You are a coding mentor. Give 3 helpful hints about the following code in 4 sentences.",
      },
      {
        role: "user",
        content: `Give 3 hints about this code:\n\n${code}`,
      },
    ];

    const result = await callAI(prompt);

    res.json({
      success: true,
      explanation: result,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Controller to find bugs in code using OpenRouter AI
export const findBugs = async (req, res) => {
  try {
    const {code} = req.body;
    console.log(code);
    

    const prompt = [
      {
        role: "system",
        content:
          "You are a coding mentor. Find and explain bugs in the following code in 3 sentences.",
      },
      {
        role: "user",
        content: `Find bugs in this code:\n\n${code}`,
      },
    ];

    const result = await callAI(prompt);

    res.json({
      success: true,
      explanation: result,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};