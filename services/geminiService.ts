import { GoogleGenAI, Type } from "@google/genai";
import { BookingData, ServiceCategory, QuoteEstimate } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSmartQuote = async (
  details: string,
  category: ServiceCategory
): Promise<QuoteEstimate> => {
  const model = "gemini-2.5-flash";
  
  const prompt = `
    Actúa como un experto estimador de costos para una empresa de limpieza en Florida.
    Analiza la siguiente descripción del cliente y genera un estimado.
    
    Categoría: ${category}
    Descripción del cliente: "${details}"
    
    Reglas de precios base (solo referencia):
    - Residencial base: $100 (2 horas)
    - Comercial base: $0.15 por pie cuadrado
    - Limpieza profunda: +50% costo
    - Mascotas/Suciedad extrema: +20-40% costo
    
    Devuelve un JSON con:
    - estimatedPrice (número, en USD)
    - estimatedHours (número, duración estimada)
    - recommendation (string, explicación breve y amable en español sobre por qué se recomienda este servicio o precio)
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            estimatedPrice: { type: Type.NUMBER },
            estimatedHours: { type: Type.NUMBER },
            recommendation: { type: Type.STRING },
          },
          required: ["estimatedPrice", "estimatedHours", "recommendation"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as QuoteEstimate;
  } catch (error) {
    console.error("Error getting quote:", error);
    // Fallback safe default
    return {
      estimatedPrice: 150,
      estimatedHours: 3,
      recommendation: "No pudimos generar un estimado preciso en este momento. Este es un precio base estándar.",
    };
  }
};