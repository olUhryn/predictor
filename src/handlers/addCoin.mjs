import withHandler from "../middleware/withHandler.mjs";
import CoinRepository from "../repositories/CoinRepository.mjs";

export const addCoin = async (event) =>
  withHandler(async () => {
    const body = JSON.parse(event.body);
    const { name, symbol } = body;
    const [coinId] = await CoinRepository.addCoin({ name, symbol });

    return {
      body: {
        coinId,
      },
    };
  });
