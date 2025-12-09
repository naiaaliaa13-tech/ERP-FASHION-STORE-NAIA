import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

let chatSession: Chat | null = null;

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY is missing. Gemini features will be mocked or fail.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const initializeChat = (): void => {
  const ai = getAiClient();
  if (!ai) return;

  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are the Accounting Agent for Fesyen Pro, a high-end fashion ERP. 
      Your role is to assist accountants and store managers with:
      1. Validating Journal Entries (Debit/Credit analysis).
      2. Suggesting Chart of Accounts (COA) classifications for transactions.
      3. Explaining financial variances.
      4. Ensuring compliance with retail accounting standards.
      
      Keep responses professional, concise, and helpful. Format output nicely with bullet points if complex.`,
    },
  });
};

export const sendMessageToAgent = async (message: string): Promise<string> => {
  if (!chatSession) {
    // Fallback for demo if no API key
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("I am the Fesyen Pro Accounting AI. Please configure your API_KEY to enable real-time analysis. Currently running in offline demo mode. I can see you are asking about: " + message);
      }, 1000);
    });
  }

  try {
    const response: GenerateContentResponse = await chatSession.sendMessage({ message });
    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error communicating with the Accounting Agent. Please check your connection or API limit.";
  }
};

export const analyzePricing = async (productContext: string): Promise<string> => {
    const ai = getAiClient();
    if (!ai) return "AI Analysis unavailable without API Key.";

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Analyze the following product context and suggest a dynamic pricing strategy (Keep it under 50 words): ${productContext}`
        });
        return response.text || "No analysis generated.";
    } catch (e) {
        return "Failed to analyze pricing.";
    }
}
