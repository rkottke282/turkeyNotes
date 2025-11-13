import { GoogleGenAI } from "@google/genai";
import { Subject } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generatePoem(
  subjects: Subject[],
  lineCount: number,
  rhymeScheme: string
): Promise<string> {
  const subjectDetails = subjects
    .map((s) => `- ${s.name}: ${s.description}`)
    .join("\n");

  const prompt = `
    Create a short poem with a strong Thanksgiving holiday theme.

    The poem MUST adhere to the following strict rules:
    1.  It must have exactly ${lineCount} lines.
    2.  The rhyming scheme must be exactly: ${rhymeScheme}.

    The poem MUST creatively incorporate the following subjects and their descriptions:
    ${subjectDetails}

    The tone should be festive, warm, and perhaps a little humorous.
    Return only the complete poem as a plain text string, without any additional titles, headings, or commentary.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Error generating poem:", error);
    throw new Error("Failed to generate poem. Please check the console for details.");
  }
}


export async function refinePoem(
  originalPoem: string,
  refinementType: 'simplify' | 'addElegance'
): Promise<string> {
  const instruction =
    refinementType === 'simplify'
      ? 'Rewrite the following poem to be simpler and easier to understand. Retain the original meaning, Thanksgiving theme, and rhyming structure.'
      : 'Rewrite the following poem with more elegant, sophisticated, and vivid language. Enhance the imagery while retaining the original meaning, Thanksgiving theme, and rhyming structure.';

  const prompt = `
    ${instruction}

    Here is the poem:
    """
    ${originalPoem}
    """

    Return only the complete, refined poem as a plain text string, without any additional titles, headings, or commentary.
  `;

   try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Error refining poem:", error);
    throw new Error("Failed to refine poem. Please check the console for details.");
  }
}
