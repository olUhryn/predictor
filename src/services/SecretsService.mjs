import {
  SecretsManagerClient,
  GetSecretValueCommand,
} from "@aws-sdk/client-secrets-manager";

const { DB_SECRET_ARN } = process.env;

const secretsManagerClient = new SecretsManagerClient();

let cachedCredentials = null;

const SecretService = {
  async getCredentials() {
    if (cachedCredentials) {
      return cachedCredentials;
    }

    const command = new GetSecretValueCommand({ SecretId: DB_SECRET_ARN });

    try {
      const data = await secretsManagerClient.send(command);

      if ("SecretString" in data) {
        cachedCredentials = JSON.parse(data.SecretString);
        return cachedCredentials;
      }

      throw new Error("Secret did not contain a SecretString property.");
    } catch (error) {
      throw error;
    }
  },
};

export default SecretService;
