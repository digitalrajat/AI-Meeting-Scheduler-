import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available in the environment variables
const apiKey = process.env.API_KEY;

// FIX: Conditionally initialize GoogleGenAI client only if an API key is provided.
// This prevents initializing with an invalid key (' ') and causing downstream errors.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

if (!apiKey) {
  console.warn("API_KEY environment variable not set. Gemini API calls will use a fallback message.");
}

export const generateWelcomeMessage = async (buyerCount: number, sellerCount: number): Promise<string> => {
  // FIX: Check for the initialized 'ai' client instead of just the key's existence to determine if we can call the API.
  if (!ai) {
    return `Welcome to this exclusive matchmaking event! We are thrilled to host ${buyerCount} esteemed buyers and ${sellerCount} innovative sellers. Our goal is to foster powerful connections and unlock new opportunities. Let the successful meetings begin!`;
  }

  try {
    const prompt = `Generate a short, professional, and welcoming opening message for a B2B matchmaking event. There are ${buyerCount} buyers and ${sellerCount} sellers attending. The tone should be optimistic and focused on fostering successful partnerships. Keep it under 50 words.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error generating welcome message:", error);
    // Provide a graceful fallback message
    return `Welcome! We're excited to bring together ${buyerCount} buyers and ${sellerCount} sellers for a day of productive networking and partnership building.`;
  }
};
