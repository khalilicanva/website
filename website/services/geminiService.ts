import { GoogleGenAI } from "@google/genai";

// NOTE: In a real app, never expose keys on the client.
// This is for demonstration purposes within the "no backend" constraint.
// The user prompt guidelines assume process.env.API_KEY availability.
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const generateCraneDescription = async (
  specs: { brand: string; model: string; year: number; type: string; capacity: number },
  language: 'en' | 'fa'
): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key is missing. Returning mock description.");
    return language === 'en' 
      ? "AI generation unavailable. Please check your API Key." 
      : "تولید هوشمند در دسترس نیست. لطفا کلید API را بررسی کنید.";
  }

  const prompt = `
    You are a professional industrial copywriter for a crane marketplace called JARSARI.
    Write a compelling, professional sales description for a crane with the following specifications:
    Brand: ${specs.brand}
    Model: ${specs.model}
    Year: ${specs.year}
    Type: ${specs.type}
    Capacity: ${specs.capacity} tons

    Language: ${language === 'en' ? 'English' : 'Persian (Farsi)'}
    Tone: Professional, Industrial, Trustworthy.
    Length: Short paragraph (approx 50-80 words).
    Do not add any markdown formatting like bold or italics.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || '';
  } catch (error) {
    console.error("Gemini API Error:", error);
    return language === 'en' 
      ? "Error generating description. Please try again." 
      : "خطا در تولید توضیحات. لطفا دوباره تلاش کنید.";
  }
};
