const axios = require("axios");

async function testMistral() {
  const prompt = "You are a QA tester. List 3 simple test scenarios for a login page.";
  try {
    const res = await axios.post("http://localhost:11434/api/generate", {
      model: "mistral",
      prompt,
      stream: false,
    });
    console.log("Mistral Response:\n", res.data.response);
  } catch (err) {
    console.error("Mistral API call failed:", err);
  }
}

testMistral();
