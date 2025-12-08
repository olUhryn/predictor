import withHandler from "../middleware/withHandler.mjs";
import AiService from "../services/AiService.mjs";
import PromptService from "../services/PromptService.mjs";

export const getPrediction = async (event) =>
  withHandler(async () => {
    const body = JSON.parse(event.body);
    const { name, symbol } = body;
    const response = await AiService.getContent(
      PromptService.generateInvestorPrompt({ name, symbol })
    );

    return {
      body: {
        prediction: response,
      },
    };
  });
