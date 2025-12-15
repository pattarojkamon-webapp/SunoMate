import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SongParams, GeneratedSong, WebContentResult } from "../types";

const parseApiKey = (): string | undefined => {
  try {
    return process.env.API_KEY;
  } catch (e) {
    return undefined;
  }
}

const API_KEY = parseApiKey();

// Define the response schema for song generation
const songResponseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "A creative and catchy title for the song." },
    stylePrompt: { type: Type.STRING, description: "A precise, comma-separated style description optimized for Suno.com (e.g., 'Upbeat Pop, Female Vocals, 128 BPM, Synth-heavy')." },
    lyrics: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING, description: "Section type (Intro, Verse, Chorus, Bridge, Outro)" },
          content: { type: Type.STRING, description: "The lyrics for this section." }
        },
        required: ["type", "content"]
      }
    },
    explanation: { type: Type.STRING, description: "Brief explanation of why these parameters were chosen." }
  },
  required: ["title", "stylePrompt", "lyrics", "explanation"]
};

// Define schema for web content analysis
const webAnalysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING, description: "A concise summary of the content suitable for song inspiration." },
    themes: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "Key themes or emotions extracted from the content."
    }
  },
  required: ["summary", "themes"]
};

export const generateSongContent = async (params: SongParams): Promise<GeneratedSong> => {
  if (!API_KEY) throw new Error("API Key not found");

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  const prompt = `
    Create a professional song structure and Suno.com style prompts.
    
    Topic: ${params.topic}
    Context: ${params.customContext || "None"}
    Genre: ${params.genre}
    Mood: ${params.mood}
    Occasion: ${params.occasion}
    Language: ${params.language}

    The lyrics must be culturally appropriate for the '${params.occasion}' occasion.
    For 'Royal' or 'National' occasions, use formal and poetic language.
    For 'Personal' or 'Viral', use contemporary, catchy, Gen Z slang where appropriate (if language matches).
    
    The 'stylePrompt' must be a comma-separated string of musical tags compatible with Suno.com's AI. 
    Include genre, instruments, vocal gender/style, tempo, and vibe.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: songResponseSchema,
      systemInstruction: "You are a world-class music producer and songwriter. You specialize in creating prompts for generative music AI like Suno. You understand music theory, lyrical structure, and cultural nuances."
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as GeneratedSong;
};

export const analyzeWebContent = async (input: string, isUrl: boolean): Promise<WebContentResult> => {
  if (!API_KEY) throw new Error("API Key not found");

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  let prompt = "";
  let tools: any[] = [];

  if (isUrl) {
    // Guidelines: responseMimeType/responseSchema not allowed with googleSearch.
    // Explicitly ask for JSON in the prompt.
    prompt = `Analyze the content of this URL to extract themes for a song: ${input}. Return a JSON object with keys "summary" (string) and "themes" (string array).`;
    tools = [{ googleSearch: {} }];
  } else {
    prompt = `Analyze this text to extract themes for a song: "${input.substring(0, 2000)}..."`;
  }

  const config: any = {};
  if (tools.length > 0) {
    config.tools = tools;
  } else {
    config.responseMimeType = "application/json";
    config.responseSchema = webAnalysisSchema;
  }

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash", // Use 2.5 flash for speed, if URL search fails, it handles text well.
    contents: prompt,
    config: config
  });

  let text = response.text;
  if (!text) throw new Error("Failed to analyze content");

  // Clean up potential markdown formatting if not using strict JSON mode (googleSearch case)
  if (tools.length > 0) {
    text = text.replace(/```json\n?|\n?```/g, '').trim();
    const jsonStart = text.indexOf('{');
    const jsonEnd = text.lastIndexOf('}');
    if (jsonStart !== -1 && jsonEnd !== -1) {
      text = text.substring(jsonStart, jsonEnd + 1);
    }
  }

  return JSON.parse(text) as WebContentResult;
};