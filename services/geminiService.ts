import { GoogleGenAI } from "@google/genai";
import { Document } from '../types';

const getAiClient = () => {
  // Ideally this comes from process.env.API_KEY, handled by the environment
  const apiKey = process.env.API_KEY || '';
  // Fallback for demo purposes if env not set (user would provide key in a real app)
  if (!apiKey) {
    console.warn("No API Key found in process.env.API_KEY");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateLineItemDescription = async (prompt: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a professional invoice line item description for: "${prompt}". Keep it concise (under 15 words) and professional.`,
    });
    return response.text.trim();
  } catch (error) {
    console.error("AI Generation Error:", error);
    return "Service Rendered (AI Unavailable)";
  }
};

export const analyzeFinancialHealth = async (documents: Document[]): Promise<string> => {
  try {
    const ai = getAiClient();
    
    // Prepare a summary payload
    const summary = documents.map(d => ({
      type: d.type,
      total: d.total,
      status: d.status,
      date: d.date
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a financial analyst. Analyze this invoice data and give 3 short, bulleted insights about cash flow and pending revenue. Data: ${JSON.stringify(summary)}. Format as markdown bullets.`,
    });
    return response.text;
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return "Could not generate insights at this time.";
  }
};