// utils/gemini.js
require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

// ✅ Check for API Key
if (!process.env.GEMINI_API_KEY) {
  throw new Error("❌ Missing GEMINI_API_KEY in environment variables.");
}

// ✅ Initialize Gemini Client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ✅ Use correct model name and pass generationConfig
const model = genAI.getGenerativeModel({
  model: "gemini-1.5-pro",
  generationConfig: {
    temperature: 0.9,
    topK: 40,
    topP: 0.8,
    maxOutputTokens: 2048,
  },
});

async function summarizeTasks(tasks) {
  try {
    if (!tasks || !tasks.length) return "No tasks to summarize.";

    const prompt = `Summarize the following tasks in a few sentences:\n${JSON.stringify(tasks, null, 2)}`;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    return result.response.text();
  } catch (error) {
    console.error("❌ Error in summarizeTasks:", error);
    throw new Error("Summarization failed. Check model name and API key.");
  }
}

async function answerTaskQuestion(task, question) {
  try {
    if (!task || !question) return "Task and question are required.";

    const prompt = `Task Details:\n${JSON.stringify(task, null, 2)}\n\nQuestion: ${question}\n\nProvide a helpful, concise answer.`;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    return result.response.text();
  } catch (error) {
    console.error("❌ Error in answerTaskQuestion:", error);
    throw new Error("Answering failed. Check model name and API key.");
  }
}


module.exports = { summarizeTasks, answerTaskQuestion };
