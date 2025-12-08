import dbClient from "../dbClient.mjs";

const CoinRepository = {
  async addCoin({ name, symbol }) {
    return await dbClient("coins")
      .insert({
        name,
        symbol,
      })
      .returning("coin_id");
  },
};

export default CoinRepository;
