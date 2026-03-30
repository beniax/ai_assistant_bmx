import { useState } from "react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    setResult("Loading...");

    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.REACT_APP_GROQ_API_KEY}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              {
                role: "system",
                content:
                  "You are a senior frontend engineer. Generate clean React component code.",
              },
              {
                role: "user",
                content: prompt,
              },
            ],
          }),
        },
      );

      const data = await response.json();
      console.log(data, "--data");

      if (data?.choices?.[0]?.message?.content) {
        setResult(data.choices[0].message.content);
      } else {
        setResult("No response generated");
      }
    } catch (error) {
      console.error(error);
      setResult("Error generating code");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* title */}
        <h2 className="text-3xl font-bold text-center text-white mb-8">
          AI Code Assistant
        </h2>

        {/* textarea */}
        <textarea
          rows="5"
          placeholder="Enter prompt (e.g. Create login form in React)"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full bg-gray-900 text-gray-100 border border-gray-700 rounded-xl p-4 text-sm placeholder-gray-500 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 resize-none transition-all"
        />

        {/* button */}
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="mt-4 w-full bg-violet-600 hover:bg-violet-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all duration-200 active:scale-95 cursor-pointer"
        >
          {loading ? "Generating..." : "Generate Code"}
        </button>

        {/* output */}
        {result && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-400 mb-2">
              Output:
            </h3>
            <pre className="bg-gray-900 border border-gray-700 rounded-xl p-4 text-sm text-green-400 overflow-x-auto overflow-y-auto whitespace-pre-wrap max-h-96">
              {result}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
