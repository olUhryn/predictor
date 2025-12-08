import withHandler from "../middleware/withHandler.mjs";
import ApiService from "../services/ApiService.mjs";

export const getAllCoins = async (event) =>
  withHandler(async () => {
    const response = await ApiService.getAllCoins();

    return {
      body: {
        coins: response.data.data,
      },
    };
  });
