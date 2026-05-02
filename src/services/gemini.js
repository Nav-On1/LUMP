const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export async function callGemini(prompt) {
  if (!prompt?.trim()) return "Invalid prompt.";

  try {
   const response = await fetch(
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": GEMINI_API_KEY
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }]
        }
      ]
    })
  }
);

    if (!response.ok) {
      const error = await response.text();
      console.error("Gemini error:", error);
      return "Gemini API failed";
    }

    const data = await response.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "No response";
  } catch (err) {
    console.error(err);
    return "Service unavailable";
  }
}