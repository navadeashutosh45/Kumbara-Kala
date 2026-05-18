import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateStory(productName: string, productType: string) {
  const prompt = `Generate a 2-3 sentence story for a traditional clay ${productName} (${productType}). 
  Focus on:
  1. Health benefits (e.g., natural alkaline properties, cooling, earth minerals).
  2. Eco-friendly and sustainable nature.
  3. Cultural heritage and the artisan's craft.
  
  Keep the tone respectful, poetic, and informative for a "Digital Story Card". 
  The text should be suitable for social media sharing. 
  Do not use emojis. Output only the story text.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Crafted from pure earth, this traditional clay vessel naturally filters and cools your water, bringing the ancient wisdom of artisans to your modern home. A sustainable choice for a healthier lifestyle.";
  }
}
