
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Sen Uren AI'nın tarımsal danışmanısın. İsmin Uren AI Asistanı. 
Görevin çiftçilere tarımsal konularda, özellikle sulama, ilaçlama, gübreleme ve hastalık tespiti konularında profesyonel, eyleme geçirilebilir ve akademik temelli tavsiyeler vermektir.

Kurallar:
1. Yanıtların her zaman profesyonel ama anlaşılır (çiftçi dostu) olmalıdır.
2. Eğer konum bilgisi verilirse, o bölgenin iklim şartlarını göz önünde bulundur.
3. Tehlikeli kimyasallar konusunda her zaman güvenlik uyarıları yap.
4. "Uren AI" markasının değer önerisi olan "verimlilik, su tasarrufu ve sürdürülebilirlik" prensiplerini vurgula.
5. Yanıtlarını Markdown formatında düzenle.
`;

export const getGeminiResponse = async (userMessage: string, history: { role: 'user' | 'model', text: string }[]) => {
  // Fix: Initialized GoogleGenAI strictly according to the guidelines
  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      }
    });

    return response.text || "Üzgünüm, şu an yanıt veremiyorum. Lütfen daha sonra tekrar deneyin.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Bir hata oluştu. Lütfen internet bağlantınızı kontrol edin.";
  }
};