# IntellifyAI - Sales Call Intelligence Pipeline

A full-stack AI application that processes sales call transcripts and automatically extracts structured MEDDIC signals, objection analysis, deal risk scores, and manager coaching points. 

Built for the IntellifyAI Track 1 Engineering Assessment.

## 🚀 Tech Stack
* **Backend:** Node.js, Express, Multer
* **Frontend:** React, Vite
* **AI Provider:** Google Gemini (gemini-2.5-flash)

## 🧠 System Architecture & Prompt Design
This system utilizes a strictly enforced JSON-schema prompt design. Instead of relying on the LLM to format unstructured text, the `systemInstruction` forces the model into a rigid blueprint. 

### Key Engineering Decisions:
1. **JSON Enforcement:** By declaring `responseMimeType: "application/json"` and providing a strict structural blueprint in the system prompt, the backend guarantees a predictably parsed object for the React frontend, preventing UI crashes.
2. **Confidence Scoring:** The prompt explicitly forces the AI to assign a "High/Medium/Low" confidence score to every MEDDIC element based on the presence of direct verbatim quotes, preventing hallucinations on vague discovery calls.
3. **Safety Fallbacks:** The React frontend utilizes optional chaining (`?.`) and fallback UI states to ensure that if the AI hallucinates or skips a specific key (like `deal_risk`), the application gracefully degrades rather than crashing.

## ⚙️ How to Run Locally

### 1. Backend Setup
\`\`\`bash
cd backend
npm install
# Create a .env file and add your GEMINI_API_KEY
node server.js
\`\`\`

### 2. Frontend Setup
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

## 📁 Included Sample Data
Inside the `backend/data` directory, you will find three sample transcripts representing different deal stages:
* `discovery.txt`: Early-stage qualification.
* `mid-cycle.txt`: Evaluation and competitor objections.
* `close-attempt.txt`: Late-stage pricing negotiation and final sign-off.