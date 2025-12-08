import axios from "axios";
import SecretService from "./SecretsService.mjs";
const { CMC_API_KEY } = await SecretService.getCredentials();

const apiUrl = "https://pro-api.coinmarketcap.com/v1";

const headers = {
  headers: {
    "X-CMC_PRO_API_KEY": CMC_API_KEY,
  },
};

const apiClient = {
  get(url) {
    return axios.get(url, headers);
  },
};

const ApiService = {
  async getAllCoins() {
    return await apiClient.get(`${apiUrl}/cryptocurrency/listings/latest`);
  },
};

export default ApiService;
