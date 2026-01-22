import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

if (!process.env.GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY missing in server/.env");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/* ===============================
   ✅ GENERATE COURSE API
   =============================== */
app.post("/api/generate-course", async (req, res) => {
  try {
    const { goal, level, learningStyle } = req.body;

    const prompt = `
You are an expert educator.

Return ONLY valid JSON.
NO markdown.
NO explanation text.

JSON FORMAT (STRICT):

{
  "title": "string",
  "description": "string",
  "modules": [
    {
      "title": "string",
      "content": "PART 1 TEXT ---MISSION_SPLIT--- PART 2 TEXT ---MISSION_SPLIT--- PART 3 TEXT"
    },
    {
      "title": "string",
      "content": "PART 1 TEXT ---MISSION_SPLIT--- PART 2 TEXT ---MISSION_SPLIT--- PART 3 TEXT"
    },
    {
      "title": "string",
      "content": "PART 1 TEXT ---MISSION_SPLIT--- PART 2 TEXT ---MISSION_SPLIT--- PART 3 TEXT"
    }
  ]
}

RULES:
- Each PART must be meaningful (5–6 sentences)
- NEVER leave content empty
- ALWAYS include ---MISSION_SPLIT---

Topic: ${goal}
Level: ${level}
Learning Style: ${learningStyle}
`;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    let course;
    try {
      course = JSON.parse(text);
    } catch (err) {
      console.error("❌ JSON parse failed. Raw Gemini output:", text);
      return res.status(500).json({ error: "Invalid AI response" });
    }

    res.json(course);

  } catch (error) {
    console.error("❌ Backend Gemini crash:", error);
    res.status(500).json({ error: "Failed to generate course" });
  }
});

/* ===============================
   ✅ SERVER START
   =============================== */
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
