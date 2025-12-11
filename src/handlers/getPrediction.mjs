import withHandler from "../middleware/withHandler.mjs";
import AiService from "../services/AiService.mjs";
import PromptService from "../services/PromptService.mjs";
import { getText } from "../helpers.mjs";

export const getPrediction = async (event) =>
  withHandler(async () => {
    const body = JSON.parse(event.body);
    const { name, symbol } = body;

    const cryptoNews = await AiService.getWebContent(
      PromptService.generateCryptoWebSearchPrompt({ name, symbol })
    );

    const macroEconomicNews = await AiService.getWebContent(
      PromptService.generateMacroAnalystWebSearchPrompt()
    );

    const response = await AiService.getContent(
      PromptService.generateInvestorPrompt({
        name,
        symbol,
        cryptoNews: getText(cryptoNews),
        macroEconomicNews: getText(macroEconomicNews),
      })
    );

    return {
      body: {
        prediction: response,
      },
    };
  });
