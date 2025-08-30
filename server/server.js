// require("dotenv").config();
// const express = require("express");
// const puppeteer = require("puppeteer");
// const bodyParser = require("body-parser");
// const cors = require("cors");
// const { GoogleGenerativeAI } = require("@google/generative-ai");

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// app.use((req, res, next) => {
//   console.log(`Received ${req.method} request on ${req.url}`);
//   next();
// });

// app.post("/api/scan", async (req, res) => {
//   const { url, prompt } = req.body;

//   if (!url) {
//     return res.status(400).json({ error: "URL is required" });
//   }

//   const defaultPrompt = "You are a QA tester. Based on this webpage content, list test scenarios in a clear, concise, and numbered list.";
//   const finalPrompt = prompt || defaultPrompt;

//   try {
//     const browser = await puppeteer.launch({
//       headless: "new",
//       args: ['--no-sandbox', '--disable-setuid-sandbox']
//     });

//     const page = await browser.newPage();
//     await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });

//     const pageText = await page.evaluate(() => document.body.innerText);
//     await browser.close();

//     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

//     const result = await model.generateContent({
//       contents: [
//         {
//           role: "user",
//           parts: [{ text: `${finalPrompt}:\n\n${pageText.slice(0, 8000)}` }],
//         },
//       ],
//     });

//     const content = result.response.text();
//     const testCases = content.split("\n").filter(line => line.trim() !== '');

//     res.json({ testCases });
//   } catch (err) {
//     console.error("Error during scan:", err);
//     res.status(500).json({
//       error: "Failed to process the URL or generate test cases using Gemini.",
//     });
//   }
// });

// const PORT = process.env.PORT || 3001;
// app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));

//all going well in above code gemini working fine ollama taking time


// changes after 29 may 1 pm

// require("dotenv").config();
// const express = require("express");
// const puppeteer = require("puppeteer");
// const bodyParser = require("body-parser");
// const cors = require("cors");
// const axios = require("axios");
// const { GoogleGenerativeAI } = require("@google/generative-ai");

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// app.use((req, res, next) => {
//   console.log(`Received ${req.method} request on ${req.url}`);
//   next();
// });

// app.post("/api/scan", async (req, res) => {
//   const { url, prompt, model } = req.body;

//   if (!url) {
//     return res.status(400).json({ error: "URL is required" });
//   }

//   const defaultPrompt = "You are a QA tester. Based on this webpage content, list test scenarios in a clear, concise, and numbered list.";
//   const finalPrompt = prompt || defaultPrompt;

//   try {
//     const browser = await puppeteer.launch({
//       headless: "new",
//       args: ['--no-sandbox', '--disable-setuid-sandbox']
//     });

//     const page = await browser.newPage();
//     await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });

//     const pageText = await page.evaluate(() => document.body.innerText);
//     await browser.close();

//     let responseText = "";

//     if (model === "gemini") {
//       const aiModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
//       const result = await aiModel.generateContent({
//         contents: [
//           {
//             role: "user",
//             parts: [{ text: `${finalPrompt}:\n\n${pageText.slice(0, 8000)}` }],
//           },
//         ],
//       });
//       responseText = result.response.text();
//     } else if (model === "ollama") {
//       const ollamaPrompt = `${finalPrompt}:\n\n${pageText.slice(0, 8000)}`;
//       const ollamaRes = await axios.post("http://localhost:11434/api/generate", {
//         model: "mistral",
//         prompt: ollamaPrompt,
//         stream: false,
//       });
//       responseText = ollamaRes.data.response;
//     } else {
//       return res.status(400).json({ error: "Invalid model selected" });
//     }

//     const testCases = responseText.split("\n").filter(line => line.trim() !== "");

//     res.json({ testCases });
//   } catch (err) {
//     console.error("Error during scan:", err);
//     res.status(500).json({
//       error: `Failed to process the URL or generate test cases using ${model}.`,
//     });
//   }
// });

// const PORT = process.env.PORT || 3001;
// app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));




// key changes for ollama mistral handle in server.js
require("dotenv").config();
const express = require("express");
const puppeteer = require("puppeteer");
const bodyParser = require("body-parser");
const cors = require("cors");
const axios = require("axios");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const readline = require("readline");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.use((req, res, next) => {
  console.log(`📥 Received ${req.method} request on ${req.url}`);
  next();
});

app.post("/api/scan", async (req, res) => {
  const { url, prompt, model } = req.body;

  if (!url) {
    return res.status(400).json({ error: "❌ URL is required" });
  }

  const defaultPrompt = "You are a QA tester. Based on this webpage content, list test scenarios in a clear, concise, and numbered list.";
  const finalPrompt = prompt || defaultPrompt;

  try {
    // Launch Puppeteer and extract page content
    const browser = await puppeteer.launch({
      headless: "new",
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });

    const pageText = await page.evaluate(() => document.body.innerText);
    await browser.close();

    let responseText = "";

    // 🔹 If model is Gemini
    if (model === "gemini") {
      const aiModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await aiModel.generateContent({
        contents: [
          {
            role: "user",
            parts: [{ text: `${finalPrompt}:\n\n${pageText.slice(0, 8000)}` }],
          },
        ],
      });
      responseText = result.response.text();

    // 🔹 If model is Mistral (Ollama)
    } else if (model === "ollama") {
      const ollamaPrompt = `${finalPrompt}:\n\n${pageText.slice(0, 8000)}`;

      // Fetch streamed response from Ollama
      const ollamaRes = await axios.post(
        "http://localhost:11434/api/generate",
        {
          model: "mistral",
          prompt: ollamaPrompt,
          stream: true,
        },
        { responseType: "stream" }
      );

      // Read and concatenate streamed lines
      const rl = readline.createInterface({
        input: ollamaRes.data,
        crlfDelay: Infinity,
      });

      for await (const line of rl) {
        if (line.trim() === "") continue;
        try {
          const parsed = JSON.parse(line);
          if (parsed.response) {
            responseText += parsed.response;
          }
        } catch (err) {
          console.warn("⚠️ Failed to parse stream line:", line);
        }
      }

    } else {
      return res.status(400).json({ error: "❌ Invalid model selected. Use 'gemini' or 'ollama'." });
    }

    // Clean and split test cases
    const testCases = responseText
      .split("\n")
      .map(line => line.trim())
      .filter(line => line !== "");

    res.json({ testCases });

  } catch (err) {
    console.error("🔥 Error during scan:", err.message);
    res.status(500).json({
      error: `Failed to process the URL or generate test cases using model: ${model}.`,
      details: err.message,
    });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
