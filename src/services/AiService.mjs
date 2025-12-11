import { GoogleGenAI } from "@google/genai";
import SecretService from "./SecretsService.mjs";

const { AI_API_KEY } = await SecretService.getCredentials();

const AI = new GoogleGenAI({
  apiKey: AI_API_KEY,
});

const AiService = {
  async getContent(prompt) {
    try {
      return await AI.models.generateContent({
        model: "gemini-2.5-flash-lite",
        contents: prompt,
      });
    } catch (error) {
      throw error;
    }
  },
  async getWebContent(prompt) {
    try {
      return await AI.models.generateContent({
        model: "gemini-2.5-flash-lite",
        contents: prompt,
        config: {
          tools: [
            {
              googleSearch: {},
            },
          ],
        },
      });
    } catch (error) {
      throw error;
    }
  },
};

export default AiService;
