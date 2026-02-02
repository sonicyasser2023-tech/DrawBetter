
import { GoogleGenAI, Type } from "@google/genai";
import { DrawingFeedback } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeDrawing = async (
  imageData: string,
  mode: 'rate' | 'advice' | 'detect'
): Promise<DrawingFeedback> => {
  const modelName = 'gemini-3-flash-preview';
  
  const prompts = {
    rate: "Evaluate this drawing out of 10. Provide a short, encouraging score and a general comment in Arabic.",
    advice: "Identify technical errors in this drawing (anatomy, lighting, perspective, etc.) and provide 3-5 specific tips to improve it. Respond in Arabic.",
    detect: "Determine if this image is AI-generated or drawn by a human. Provide a boolean (isAiGenerated) and a confidence percentage (0-1). Explain why briefly in Arabic."
  };

  const response = await ai.models.generateContent({
    model: modelName,
    contents: {
      parts: [
        { inlineData: { data: imageData, mimeType: 'image/jpeg' } },
        { text: prompts[mode] }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER, description: "Score out of 10" },
          comment: { type: Type.STRING, description: "General feedback in Arabic" },
          errors: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of errors in Arabic" },
          advice: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of tips in Arabic" },
          isAiGenerated: { type: Type.BOOLEAN, description: "True if AI generated" },
          confidence: { type: Type.NUMBER, description: "Confidence level 0 to 1" }
        },
        required: ["comment"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return { score: 0, comment: "حدث خطأ في تحليل الرسمة.", errors: [], advice: [] };
  }
};

export const getDailyTasks = async (): Promise<string[]> => {
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "List 5 unique daily drawing challenges to improve skills (e.g., draw a hand, practice shading). Respond in Arabic.",
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
            }
        }
    });
    return JSON.parse(response.text || "[]");
}
