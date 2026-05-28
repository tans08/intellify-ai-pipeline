const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

const app = express();
const upload = multer({ dest: 'uploads/' });

// Enable communication ports
app.use(cors());
app.use(express.json());

// Connect to the AI using your hidden API key in the .env file
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// When the frontend sends text, run this function
app.post('/api/analyze', upload.single('transcript'), async (req, res) => {
    try {
        let textData = req.body.text || "";
        
        // Handle file upload if provided instead of text
        if (req.file) {
            const fs = require('fs');
            textData = fs.readFileSync(req.file.path, 'utf-8');
            fs.unlinkSync(req.file.path);
        }

        if (!textData) {
            return res.status(400).json({ error: "No transcript text found." });
        }

        // The EXACT rules and blueprint we are giving the AI
        const systemInstruction = `
        You are an expert sales intelligence system. Analyze the transcript.
        Return ONLY valid JSON exactly matching this structure:
        {
          "meddic": {
            "metrics": { "value": "string", "confidence": "High/Medium/Low", "quote": "string" },
            "economic_buyer": { "value": "string", "confidence": "High/Medium/Low", "quote": "string" },
            "decision_criteria": { "value": "string", "confidence": "High/Medium/Low", "quote": "string" },
            "decision_process": { "value": "string", "confidence": "High/Medium/Low", "quote": "string" },
            "identify_pain": { "value": "string", "confidence": "High/Medium/Low", "quote": "string" },
            "champion": { "value": "string", "confidence": "High/Medium/Low", "quote": "string" }
          },
          "completeness_score": 85,
          "objections": [
            { "text": "string", "category": "price/timing/competition", "better_response": "string" }
          ],
          "deal_risk": { 
            "score": 7, 
            "factors": ["string", "string"] 
          },
          "coaching": ["string", "string"]
        }`;

        // Send the data to Gemini AI
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Analyze this transcript:\n\n${textData}`,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json"
            }
        });

        // Send the AI's parsed JSON answer back to the display panel
        const cleanedJson = JSON.parse(response.text);
        res.json(cleanedJson);

    } catch (error) {
        console.error("Pipeline Error:", error);
        res.status(500).json({ error: "Failed to process transcript." });
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend hardware running on port ${PORT}`));