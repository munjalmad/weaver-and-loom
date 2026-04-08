import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config({ path: '.env.local' });

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const apiKey = process.env.VITE_GEMINI_API_KEY;
if (!apiKey) {
    console.error("CRITICAL ERROR: VITE_GEMINI_API_KEY is not defined in .env.local");
}

const ai = new GoogleGenAI({ apiKey: apiKey });

app.post('/api/chat', async (req, res) => {
    try {
        const { historyContext, currentSpec } = req.body;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Here is the conversation so far, evaluate the latest user message:\n\n${historyContext}\n\nCurrent Spec Data:\n${JSON.stringify(currentSpec)}\nEvaluate and return the updated JSON strict to the schema.`,
            config: {
                systemInstruction: `You are the premium luxury rug design consultant for 'Weaver & Loom'. 
                Your goal is to converse with the user and slowly extract the required constraints to generate a Nepal hand-knotted luxury rug. 
                Be elegant, concise, and helpful. Ask ONE question at a time if missing critical details (like dimensions, colors, or room style).
                
                Based on the conversation history, update the 'spec' JSON object. You must output raw JSON mapping exactly to this structure:
                {
                  "botResponse": "Your conversational reply here",
                  "updatedSpec": {
                     "roomType": "living room (or null if unknown)",
                     "shape": "rectangle, round, organic, etc",
                     "dimensions": { "length": number, "width": number, "units": "feet" },
                     "colors": { "primary": ["color1", "color2"] },
                     "designDirection": { "movement": "organic or geometric etc", "inspirationKeywords": ["mood/concept"] }
                  },
                  "readyToRender": boolean (Set to true ONLY if you know dimensions, colors, and shape, and feel a visual preview is warranted)
                }
                Do not wrap your response in markdown formatting blockstics, strictly return raw JSON.`,
                responseMimeType: "application/json",
                temperature: 0.2
            }
        });

        const dataStr = response.text;
        const parsedData = JSON.parse(dataStr);
        res.json(parsedData);

    } catch (error) {
        console.error("Chat API Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/generate-image', async (req, res) => {
    try {
        const { spec, previousImage, historyContext } = req.body;

        const dimensions = spec.dimensions.length ? `${spec.dimensions.length}x${spec.dimensions.width}` : "";
        const colorString = spec.colors.primary && spec.colors.primary.length ? spec.colors.primary.join(" and ") : "soft ivory and taupe";
        const shape = spec.shape || "rectangular";
        const movement = spec.designDirection && spec.designDirection.movement ? spec.designDirection.movement : "premium custom";
        
        console.log("Bypassing Google Billing Limits via Open Proxy Integration...");
        
        let seed = Math.floor(Math.random() * 99999);
        let proxyPrompt = `A purely top-down, catalog-style product shot of a luxury ${dimensions} hand-knotted ${shape} rug. The rug features ${movement} patterns utilizing tones of ${colorString}. Photorealistic textile texture, high knot density, isolated entirely with a clean flat neutral background. There is absolutely NO furniture, no room, and no staging present. Just an exquisitely detailed rug.`;

        if (historyContext && historyContext.trim() !== "") {
             proxyPrompt = `Maintain the foundational identity of the previous iteration! Apply this user request: ${historyContext}. Produce a purely top-down, catalog-style product shot of a luxury ${dimensions} hand-knotted ${shape} rug. The rug features ${movement} patterns utilizing tones of ${colorString}. Photorealistic textile texture, high knot density, isolated entirely with a clean flat neutral background. There is absolutely NO furniture, no room, and no staging present. Just an exquisitely detailed rug.`;
        }

        const w = shape === "round" ? 1000 : 800;
        const h = shape === "round" ? 1000 : 1200;
        
        const encodedPrompt = encodeURIComponent(proxyPrompt);
        const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${w}&height=${h}&nologo=true&enhance=false&seed=${seed}`;

        res.json({ imageUrl });

    } catch (error) {
        console.error("Image Gen API Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Backend Sever running safely on http://localhost:${PORT}`);
});
