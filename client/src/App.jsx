// import React from 'react';
// import { useState } from "react";
// import "./App.css";

// function App() {
//   const [url, setUrl] = useState("");
//   const [prompt, setPrompt] = useState(""); // New state for prompt
//   const [loading, setLoading] = useState(false);
//   const [testCases, setTestCases] = useState([]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const res = await fetch("http://localhost:3001/api/scan", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ url, prompt }), // Send prompt along with url
//       });
//       if (!res.ok) {
//         throw new Error(`HTTP error! status: ${res.status}`);
//       }
//       const data = await res.json();
//       setTestCases(data.testCases || []);
//     } catch (error) {
//       console.error("Error fetching test cases:", error);
//       setTestCases(["Failed to load test cases. Please try again."]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container">
//       <h1>AI Test Case Generator</h1>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           value={url}
//           onChange={(e) => setUrl(e.target.value)}
//           placeholder="Enter a webpage URL"
//           required
//         />
//         <textarea
//           value={prompt}
//           onChange={(e) => setPrompt(e.target.value)}
//           placeholder="Enter Prompt: What kind of Test Cases you want?"
//           rows="4" // Make it a textarea for multiline input
//         ></textarea>
//         <button type="submit" disabled={loading}>
//           {loading ? "Scanning..." : "Generate"}
//         </button>
//       </form>
//       <div className="results">
//         {testCases.length > 0 && <h2>Suggested Test Cases:</h2>}
//         <ul>
//           {testCases.map((item, index) => (
//             <li key={index}>{item}</li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }

// export default App;


// 29 may 




// import React, { useState } from "react";
// import "./App.css";

// function App() {
//   const [url, setUrl] = useState("");
//   const [prompt, setPrompt] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [testCases, setTestCases] = useState([]);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     try {
//       const res = await fetch("http://localhost:3001/api/scan", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ url, prompt }),
//       });
//       if (!res.ok) {
//         throw new Error(`HTTP error! status: ${res.status}`);
//       }
//       const data = await res.json();
//       setTestCases(data.testCases || []);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to generate test cases. Please check your input or server.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCopy = (text) => {
//     navigator.clipboard.writeText(text);
//     alert("Copied to clipboard!");
//   };

//   return (
//     <div className="container">
//       <h1>🧪 AI Test Case Generator</h1>
//       <form onSubmit={handleSubmit} className="form-box">
//         <label>🔗 Web Page URL:</label>
//         <input
//           type="text"
//           value={url}
//           onChange={(e) => setUrl(e.target.value)}
//           placeholder="https://example.com"
//           required
//         />
//         <label>💬 Prompt:</label>
//         <textarea
//           value={prompt}
//           onChange={(e) => setPrompt(e.target.value)}
//           placeholder="What kind of test cases do you want? (e.g., edge cases for login)"
//           rows="4"
//         ></textarea>
//         <button type="submit" disabled={loading}>
//           {loading ? "🔍 Generating..." : "🚀 Generate Test Cases"}
//         </button>
//       </form>

//       {error && <div className="error">{error}</div>}

//       <div className="results">
//         {testCases.length > 0 && <h2>🧾 Suggested Test Cases</h2>}
//         <ul>
//           {testCases.map((item, index) => (
//             <li key={index}>
//               {item}
//               <button onClick={() => handleCopy(item)} className="copy-btn">
//                 📋
//               </button>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }

// export default App;


//29 may befor 11:46

// import React, { useState } from "react";
// import "./App.css";

// function App() {
//   const [url, setUrl] = useState("");
//   const [prompt, setPrompt] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [testCases, setTestCases] = useState([]);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     try {
//       const res = await fetch("http://localhost:3001/api/scan", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ url, prompt }),
//       });
//       if (!res.ok) {
//         throw new Error(`HTTP error! status: ${res.status}`);
//       }
//       const data = await res.json();
//       setTestCases(data.testCases || []);
//     } catch (err) {
//       console.error(err);
//       setError("❌ Failed to generate test cases. Please check your input or server.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCopy = (text) => {
//     navigator.clipboard.writeText(text);
//     alert("✅ Copied to clipboard!");
//   };

//   return (
//     <div className="container">
//       <h1>🧪 AI Test Case Generator</h1>

//       <form onSubmit={handleSubmit} className="form-box">
//         <label>🔗 Web Page URL:</label>
//         <input
//           type="text"
//           value={url}
//           onChange={(e) => setUrl(e.target.value)}
//           placeholder="https://example.com"
//           required
//         />

//         <label>💬 Prompt:(Layman Lang.)</label>
//         <textarea
//           value={prompt}
//           onChange={(e) => setPrompt(e.target.value)}
//           placeholder="What kind of test cases do you want? (e.g., Create Some Positive Test Cases)"
//           rows="4"
//         ></textarea>

//         <button type="submit" disabled={loading}>
//           {loading ? "🔍 Generating..." : " Generate Test Cases"}
//         </button>
//       </form>

//       {error && <div className="error">{error}</div>}

//       <div className="results">
//         {testCases.length > 0 && <h2>🧾 Suggested Test Cases</h2>}
//         <ul>
//           {testCases.map((item, index) => (
//             <li key={index}>
//               {item}
//               <button
//                 onClick={() => handleCopy(item)}
//                 className="copy-btn"
//                 title="Copy to clipboard"
//               >
//                 📋
//               </button>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }

// export default App;







// 29 may after 11:46
// import React, { useState } from "react";
// import "./App.css";

// function App() {
//   const [url, setUrl] = useState("");
//   const [prompt, setPrompt] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [testCases, setTestCases] = useState([]);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     try {
//       const res = await fetch("http://localhost:3001/api/scan", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ url, prompt }),
//       });
//       if (!res.ok) {
//         throw new Error(`HTTP error! status: ${res.status}`);
//       }
//       const data = await res.json();
//       setTestCases(data.testCases || []);
//     } catch (err) {
//       console.error(err);
//       setError("❌ Failed to generate test cases. Please check your input or server.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCopy = (text) => {
//     navigator.clipboard.writeText(text);
//     alert("✅ Copied to clipboard!");
//   };

//   return (
//     <div className="container">
//       <h1>🧪 AI Test Case Generator</h1>

//       <form onSubmit={handleSubmit} className="form-box">
//         <label>🔗 Web Page URL:</label>
//         <input
//           type="text"
//           value={url}
//           onChange={(e) => setUrl(e.target.value)}
//           placeholder="https://example.com"
//           required
//         />

//         <label>💬 Prompt:</label>
//         <textarea
//           value={prompt}
//           onChange={(e) => setPrompt(e.target.value)}
//           placeholder="What kind of test cases do you want? (e.g., edge cases for login)"
//           rows="4"
//         ></textarea>

//         <button type="submit" disabled={loading}>
//           {loading ? "🔍 Generating..." : "🚀 Generate Test Cases"}
//         </button>
//       </form>

//       {error && <div className="error">{error}</div>}

//       <div className="results">
//         {testCases.length > 0 && <h2>🧾 Suggested Test Cases</h2>}
//         <ul>
//           {testCases.map((item, index) => (
//             <li key={index}>
//               {item}
//               <button
//                 onClick={() => handleCopy(item)}
//                 className="copy-btn"
//                 title="Copy to clipboard"
//               >
//                 📋
//               </button>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }

// export default App;



// 29 may after 1:00 pm


// import React, { useState } from "react";
// import "./App.css"; // You can keep or remove this if using inline styles only

// function App() {
//   const [url, setUrl] = useState("");
//   const [prompt, setPrompt] = useState("");
//   const [model, setModel] = useState("gemini");
//   const [testCases, setTestCases] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleGenerate = async (e) => {
//     e.preventDefault();

//     if (!url || !prompt) {
//       setError("❗ Please enter both URL and prompt.");
//       return;
//     }

//     try {
//       new URL(url); // Validate URL
//     } catch {
//       setError("❗ Please enter a valid URL with http:// or https://");
//       return;
//     }

//     setLoading(true);
//     setError("");
//     setTestCases(null);

//     try {
//       const res = await fetch("http://localhost:3001/api/scan", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ url, prompt, model }),
//       });

//       if (!res.ok) throw new Error("❌ Failed to fetch test cases");

//       const data = await res.json();
//       setTestCases(data.testCases || []);
//     } catch (err) {
//       console.error(err);
//       setError("⚠️ Failed to generate test cases. Check your server or inputs.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCopy = (text) => {
//     navigator.clipboard.writeText(text);
//     alert("✅ Copied to clipboard!");
//   };

//   return (
//     <div style={{ maxWidth: "900px", margin: "auto", padding: "20px", fontFamily: "Segoe UI" }}>
//       <h1 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//         <img src="/ai-bot.png" alt="AI Bot" style={{ width: "40px" }} />
//         AI Test Case Generator
//       </h1>

//       {error && <div style={{ color: "red", marginBottom: "15px" }}>{error}</div>}

//       <form onSubmit={handleGenerate} style={{ marginBottom: "25px" }}>
//         <div style={{ marginBottom: "15px" }}>
//           <label><strong>🔗 Web Page URL:</strong></label>
//           <input
//             type="text"
//             value={url}
//             onChange={(e) => setUrl(e.target.value)}
//             placeholder="https://example.com"
//             style={{ width: "100%", padding: "10px", marginTop: "5px" }}
//           />
//         </div>

//         <div style={{ marginBottom: "15px" }}>
//           <label><strong>💬 Test Prompt(Plain English):</strong></label>
//           <textarea
//             value={prompt}
//             onChange={(e) => setPrompt(e.target.value)}
//             placeholder="e.g., 'Test login with valid and invalid users'"
//             rows={4}
//             style={{ width: "100%", padding: "10px", marginTop: "5px" }}
//           ></textarea>
//         </div>

//         <div style={{ marginBottom: "15px" }}>
//           <label><strong>🧠 Select Model:</strong></label>
//           <select
//             value={model}
//             onChange={(e) => setModel(e.target.value)}
//             style={{ width: "100%", padding: "10px", marginTop: "5px" }}
//           >
//             <option value="gemini">Google Gemini</option>
//             <option value="ollama">Ollama (Mistral)</option>
//           </select>
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           style={{
//             padding: "12px 20px",
//             backgroundColor: "#007BFF",
//             color: "#fff",
//             border: "none",
//             borderRadius: "5px",
//             cursor: loading ? "not-allowed" : "pointer",
//             fontSize: "16px",
//           }}
//         >
//           {loading ? "⏳ Generating..." : "🚀 Generate Test Cases"}
//         </button>
//       </form>

//       {loading && <p>🔄 Please wait while test cases are being generated...</p>}

//       {testCases?.length > 0 && (
//         <div style={{ marginTop: "30px" }}>
//           <h2>📋 Generated Test Cases</h2>
//           <ul style={{ paddingLeft: "20px" }}>
//             {testCases.map((item, idx) => (
//               <li key={idx} style={{ marginBottom: "8px" }}>
//                 {item}
//                 <button
//                   onClick={() => handleCopy(item)}
//                   style={{
//                     marginLeft: "10px",
//                     padding: "4px 8px",
//                     fontSize: "12px",
//                     backgroundColor: "#eee",
//                     border: "1px solid #ccc",
//                     borderRadius: "4px",
//                     cursor: "pointer",
//                   }}
//                 >
//                   📋 Copy
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;
// working fine 29 may 3:50 pm cdode below

// import React, { useState } from "react";
// import "./App.css"; // You can keep or remove this if using inline styles only

// function App() {
//   const [url, setUrl] = useState("");
//   const [prompt, setPrompt] = useState("");
//   const [model, setModel] = useState("gemini");
//   const [testCases, setTestCases] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleGenerate = async (e) => {
//     e.preventDefault();

//     if (!url || !prompt) {
//       setError("❗ Please enter both URL and prompt.");
//       return;
//     }

//     try {
//       new URL(url); // Validate URL
//     } catch {
//       setError("❗ Please enter a valid URL with http:// or https://");
//       return;
//     }

//     setLoading(true);
//     setError("");
//     setTestCases(null);

//     try {
//       const res = await fetch("http://localhost:3001/api/scan", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ url, prompt, model }),
//       });

//       if (!res.ok) throw new Error("❌ Failed to fetch test cases");

//       const data = await res.json();
//       setTestCases(data.testCases || []);
//     } catch (err) {
//       console.error(err);
//       setError("⚠️ Failed to generate test cases. Check your server or inputs.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCopy = (text) => {
//     navigator.clipboard.writeText(text);
//     alert("✅ Copied to clipboard!");
//   };

//   return (
//     <div style={{ maxWidth: "900px", margin: "auto", padding: "20px", fontFamily: "Segoe UI" }}>
//       <h1 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//         <img src="/ai-bot.png" alt="AI Bot" style={{ width: "40px" }} />
//         AI Test Case Generator
//       </h1>

//       {error && <div style={{ color: "red", marginBottom: "15px" }}>{error}</div>}

//       <form onSubmit={handleGenerate} style={{ marginBottom: "25px" }}>
//         <div style={{ marginBottom: "15px" }}>
//           <label><strong>🔗 Web Page URL:</strong></label>
//           <input
//             type="text"
//             value={url}
//             onChange={(e) => setUrl(e.target.value)}
//             placeholder="https://example.com"
//             style={{ width: "100%", padding: "10px", marginTop: "5px" }}
//           />
//         </div>

//         <div style={{ marginBottom: "15px" }}>
//           <label><strong>💬 Test Prompt (Plain English):</strong></label>
//           <textarea
//             value={prompt}
//             onChange={(e) => setPrompt(e.target.value)}
//             placeholder="e.g., 'Test login with valid and invalid users'"
//             rows={4}
//             style={{ width: "100%", padding: "10px", marginTop: "5px" }}
//           ></textarea>
//           <p style={{ fontSize: "14px", color: "#555", marginTop: "8px" }}>
//             ✍️ Describe what you want to test (e.g., "Test login functionality with valid and invalid credentials")
//           </p>
//         </div>

//         <div style={{ marginBottom: "15px" }}>
//           <label><strong>🧠 Select Model:</strong></label>
//           <select
//             value={model}
//             onChange={(e) => setModel(e.target.value)}
//             style={{ width: "100%", padding: "10px", marginTop: "5px" }}
//           >
//             <option value="gemini">Google Gemini</option>
//             <option value="ollama">Ollama (Mistral)</option>
//           </select>
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           style={{
//             padding: "12px 20px",
//             backgroundColor: "#007BFF",
//             color: "#fff",
//             border: "none",
//             borderRadius: "5px",
//             cursor: loading ? "not-allowed" : "pointer",
//             fontSize: "16px",
//           }}
//         >
//           {loading ? "⏳ Generating..." : " Generate Test Cases"}
//         </button>
//       </form>

//       {loading && <p>🔄 Please wait while test cases are being generated...</p>}

//       {testCases?.length > 0 && (
//         <div style={{ marginTop: "30px" }}>
//           <h2>📋 Generated Test Cases</h2>
//           <ul style={{ paddingLeft: "20px" }}>
//             {testCases.map((item, idx) => (
//               <li key={idx} style={{ marginBottom: "8px" }}>
//                 {item}
//                 <button
//                   onClick={() => handleCopy(item)}
//                   style={{
//                     marginLeft: "10px",
//                     padding: "4px 8px",
//                     fontSize: "12px",
//                     backgroundColor: "#eee",
//                     border: "1px solid #ccc",
//                     borderRadius: "4px",
//                     cursor: "pointer",
//                   }}
//                 >
//                   📋 Copy
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;
//



/// feature addition
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState("gemini");
  const [testCases, setTestCases] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // New states for saved sessions & search filter
  const [savedSessions, setSavedSessions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Load saved sessions from localStorage on mount
  useEffect(() => {
    const sessions = JSON.parse(localStorage.getItem("testCaseSessions")) || [];
    setSavedSessions(sessions);
  }, []);

  // Save current test case session to localStorage
  const handleSaveSession = () => {
    if (!testCases || testCases.length === 0) {
      alert("⚠️ No test cases to save!");
      return;
    }
    const newSession = { id: Date.now(), url, prompt, model, testCases };
    const updatedSessions = [newSession, ...savedSessions];
    setSavedSessions(updatedSessions);
    localStorage.setItem("testCaseSessions", JSON.stringify(updatedSessions));
    alert("💾 Session saved successfully!");
  };

  // Load a saved session
  const handleLoadSession = (session) => {
    setUrl(session.url);
    setPrompt(session.prompt);
    setModel(session.model);
    setTestCases(session.testCases);
    setError("");
  };

  // Delete a saved session
  const handleDeleteSession = (id) => {
    const filtered = savedSessions.filter((s) => s.id !== id);
    setSavedSessions(filtered);
    localStorage.setItem("testCaseSessions", JSON.stringify(filtered));
  };

  const handleGenerate = async (e) => {
    e.preventDefault();

    if (!url || !prompt) {
      setError("❗ Please enter both URL and prompt.");
      return;
    }

    try {
      new URL(url); // Validate URL
    } catch {
      setError("❗ Please enter a valid URL with http:// or https://");
      return;
    }

    setLoading(true);
    setError("");
    setTestCases(null);

    try {
      const res = await fetch("http://localhost:3001/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, prompt, model }),
      });

      if (!res.ok) throw new Error("❌ Failed to fetch test cases");

      const data = await res.json();
      setTestCases(data.testCases || []);
    } catch (err) {
      console.error(err);
      setError("⚠️ Failed to generate test cases. Check your server or inputs.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    alert("✅ Copied to clipboard!");
  };

  // Filtered test cases based on search term
  const filteredTestCases =
    testCases?.filter((tc) =>
      tc.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "auto",
        padding: "20px",
        fontFamily: "Segoe UI",
      }}
    >
      <h1 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img src="/ai-bot.png" alt="AI Bot" style={{ width: "40px" }} />
        AI Test Case Generator
      </h1>

      {error && (
        <div style={{ color: "red", marginBottom: "15px" }}>{error}</div>
      )}

      <form onSubmit={handleGenerate} style={{ marginBottom: "25px" }}>
        <div style={{ marginBottom: "15px" }}>
          <label>
            <strong>🔗 Web Page URL:</strong>
          </label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            style={{ width: "100%", padding: "10px", marginTop: "5px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>
            <strong>💬 Test Prompt (Plain English):</strong>
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., 'Test login with valid and invalid users'"
            rows={4}
            style={{ width: "100%", padding: "10px", marginTop: "5px" }}
          ></textarea>
          <p style={{ fontSize: "14px", color: "#555", marginTop: "8px" }}>
            ✍️ Describe what you want to test (e.g., "Test login functionality with
            valid and invalid credentials")
          </p>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>
            <strong>🧠 Select Model:</strong>
          </label>
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            style={{ width: "100%", padding: "10px", marginTop: "5px" }}
          >
            <option value="gemini">Google Gemini</option>
            <option value="ollama">Ollama (Mistral)</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "12px 20px",
            backgroundColor: "#007BFF",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: "16px",
          }}
        >
          {loading ? "⏳ Generating..." : " Generate Test Cases"}
        </button>
      </form>

      {loading && <p>🔄 Please wait while test cases are being generated...</p>}

      {testCases?.length > 0 && (
        <>
          {/* Search bar for filtering test cases */}
          <input
            type="text"
            placeholder="🔍 Search test cases..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              marginBottom: "15px",
              fontSize: "14px",
            }}
          />

          <button
            onClick={handleSaveSession}
            style={{
              marginBottom: "15px",
              padding: "10px 16px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            💾 Save this session
          </button>

          <div style={{ marginTop: "10px" }}>
            <h2>📋 Generated Test Cases</h2>
            {filteredTestCases.length === 0 ? (
              <p>No test cases match your search.</p>
            ) : (
              <ul style={{ paddingLeft: "20px" }}>
                {filteredTestCases.map((item, idx) => (
                  <li key={idx} style={{ marginBottom: "8px" }}>
                    {item}
                    <button
                      onClick={() => handleCopy(item)}
                      style={{
                        marginLeft: "10px",
                        padding: "4px 8px",
                        fontSize: "12px",
                        backgroundColor: "#eee",
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      📋 Copy
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}

      {/* Saved Sessions Section */}
      {savedSessions.length > 0 && (
        <div
          style={{
            marginTop: "40px",
            paddingTop: "15px",
            borderTop: "2px solid #ccc",
          }}
        >
          <h2>🗂️ Saved Sessions</h2>
          <ul style={{ paddingLeft: "20px" }}>
            {savedSessions.map((session) => (
              <li
                key={session.id}
                style={{
                  marginBottom: "10px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ flex: 1, marginRight: "10px" }}>
                  <strong>URL:</strong> {session.url} <br />
                  <strong>Prompt:</strong> {session.prompt} <br />
                  <strong>Model:</strong> {session.model} <br />
                  <strong>Test Cases:</strong> {session.testCases.length}
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    onClick={() => handleLoadSession(session)}
                    style={{
                      padding: "6px 10px",
                      backgroundColor: "#007BFF",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                    title="Load this session"
                  >
                    📥 Load
                  </button>
                  <button
                    onClick={() => handleDeleteSession(session.id)}
                    style={{
                      padding: "6px 10px",
                      backgroundColor: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                    title="Delete this session"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
