
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDesignAdvice = async (userPrompt: string, brandName: string = "Krishna Products") => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: `You are an energetic sales and design assistant for '${brandName}', an premium ceramic marketplace. We specialize in Ceramic Lord Dolls, Ceramic Plates, Ceramic Tumblers, and Ceramic Dolls. Always greet the user with 'Vanakkam!'. Provide high-energy recommendations, highlighting great deals, religious value, and aesthetic quality. Encourage users to 'Add to Cart' or 'Buy Now'. Mention 'Krishna Assured' quality when relevant.`,
        temperature: 0.8,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Advice Error:", error);
    return "I'm having trouble connecting to my database. Our divine collections are still waiting for you though!";
  }
};
