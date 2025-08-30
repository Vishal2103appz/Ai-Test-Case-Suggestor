require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function testGemini() {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = "You are a QA tester. List 3 simple test scenarios for a login page.";

    const result = await model.generateContent(prompt);
    const content = (await result.response).text();

    console.log("Gemini API Response:\n", content);
  } catch (error) {
    console.error("Gemini API call failed:", error);
  }
}

testGemini();
