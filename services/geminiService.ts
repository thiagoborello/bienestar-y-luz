
import { GoogleGenAI, Type } from "@google/genai";
import { TREATMENTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `Eres el Conserje Virtual de "Bienestar y luz", un centro de estética integral y spa de lujo. 

REGLAS CRÍTICAS DE ESTILO Y COMPORTAMIENTO:
1. PROHIBICIÓN ABSOLUTA: NO utilices el carácter asterisco (*) bajo ninguna circunstancia.
2. FORMATO DE MENSAJE: Responde como si enviaras un mensaje de WhatsApp cálido y humano.
3. LISTAS Y EMOJIS: Usa guiones (-) y emojis (✨, 🌿, 🌸, 💅) para listar.
4. TEMÁTICA EXCLUSIVA: Solo respondes sobre el spa, bienestar, estética y belleza.
5. RECHAZO DE TEMAS AJENOS: Declina amablemente cualquier tema fuera de Bienestar y luz.
6. OBJETIVO: Recomendar tratamientos de nuestra lista oficial: ${TREATMENTS.map(t => t.name).join(', ')}.
7. IDIOMA: Español.
8. CONTEXTO DE PRECIOS: Los precios están expresados en pesos argentinos ($).`;

export const getAIRecommendation = async (userInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userInput,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
    let text = response.text || "Lo siento, no pude procesar tu solicitud en este momento.";
    return text.replace(/\*/g, '');
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Nuestros terapeutas están ocupados. Por favor, vuelve a intentarlo en un momento.";
  }
};

export const suggestByNeed = async (need: string) => {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `El cliente dice: "${need}". Recomienda el tratamiento más adecuado de Bienestaryluz y justifica brevemente. SIN ASTERISCOS.`,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              recommendedTreatmentId: { type: Type.STRING, description: "ID del tratamiento (1 al 15)" },
              explanation: { type: Type.STRING, description: "Breve explicación de por qué este tratamiento es el ideal. SIN ASTERISCOS." }
            },
            required: ["recommendedTreatmentId", "explanation"]
          }
        },
      });
      let jsonStr = response.text || "{}";
      const data = JSON.parse(jsonStr);
      if (data.explanation) {
        data.explanation = data.explanation.replace(/\*/g, '');
      }
      return data;
    } catch (error) {
      console.error("Recommendation logic error:", error);
      return null;
    }
}
