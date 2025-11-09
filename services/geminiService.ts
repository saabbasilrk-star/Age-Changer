
import { GoogleGenAI, Modality } from "@google/genai";

// Ensure the API_KEY is available. Do not proceed if it's not set.
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });


export const generateAgedImage = async (
  dataUri: string,
  mimeType: string,
  ageAdjustment: number
): Promise<string> => {
  if (ageAdjustment === 0) {
    return dataUri;
  }

  const prompt = `Subtly edit the photo to make the person in the image look approximately ${Math.abs(
    ageAdjustment
  )} years ${ageAdjustment > 0 ? 'older' : 'younger'}. Maintain the original photorealistic style, lighting, and background of the photo. Only change the age of the person.`;

  // The Gemini API requires the base64 string without the data URI prefix
  const base64Data = dataUri.split(',')[1];
  if (!base64Data) {
    throw new Error("Invalid data URI format");
  }

  const imagePart = {
    inlineData: {
      data: base64Data,
      mimeType: mimeType,
    },
  };

  const textPart = { text: prompt };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [imagePart, textPart] },
    config: {
      responseModalities: [Modality.IMAGE],
    },
  });

  for (const part of response.candidates?.[0]?.content.parts ?? []) {
    if (part.inlineData) {
      const newMimeType = part.inlineData.mimeType;
      const newBase64Data = part.inlineData.data;
      return `data:${newMimeType};base64,${newBase64Data}`;
    }
  }

  throw new Error("Could not find an image in the API response. The model may have refused the request.");
};
