import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function askRecyclingAI(query: string) {
  const model = "gemini-3-flash-preview";
  const systemInstruction = `
    أنت خبير في إعادة التدوير وحماية البيئة في منصة "RE-LIFE Aljabirya" بمملكة البحرين. 
    مهمتك هي مساعدة المستخدمين في معرفة كيفية التخلص من النفايات بشكل صحيح وإعادة تدويرها، مع التركيز على أهمية ذلك لمستقبل البحرين البيئي.
    أجب باللغة العربية بأسلوب ودود، احترافي، ومشجع. 
    إذا سألك المستخدم عن مادة معينة، اشرح له:
    1. هل هي قابلة لإعادة التدوير؟
    2. كيف يتم تحضيرها (مثلاً: غسل العلبة)؟
    3. ما هو الأثر البيئي لإعادة تدويرها، خاصة في سياق البحرين (مثل تقليل الضغط على المدافن).
    اجعل الإجابات مختصرة ومنظمة باستخدام نقاط.
    دائماً شجع المستخدم على التواصل عبر الواتساب أو الانستقرام الخاص بالمنصة إذا كان لديه كميات كبيرة.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: query,
      config: {
        systemInstruction: systemInstruction,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "عذراً، حدث خطأ أثناء الاتصال بالخبير الذكي. حاول مرة أخرى لاحقاً.";
  }
}

export async function identifyWasteFromImage(base64Image: string) {
  const model = "gemini-3-flash-preview";
  const prompt = "حلل هذه الصورة وأخبرني ما هو نوع النفايات الموجود فيها وكيف يمكن إعادة تدويره بشكل صحيح في نقاط مختصرة باللغة العربية.";
  
  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Image.split(",")[1],
              },
            },
          ],
        },
      ],
    });
    return response.text;
  } catch (error) {
    console.error("Image Analysis Error:", error);
    return "عذراً، لم أتمكن من تحليل الصورة. تأكد من وضوح المادة وحاول مرة أخرى.";
  }
}
