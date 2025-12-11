import SecretService from "./services/SecretsService.mjs";
import knex from 'knex';

const { DB_PORT, DB_CLIENT } = process.env;
const { DB_HOST, DB_NAME, DB_USER_NAME, DB_PASSWORD } =
  await SecretService.getCredentials();

const connection = {
  ssl: { rejectUnauthorized: false },
  host: DB_HOST,
  port: DB_PORT,
  user: DB_USER_NAME,
  database: DB_NAME,
  password: DB_PASSWORD,
};

const dbClient = knex({
  client: DB_CLIENT,
  connection,
});

export default dbClient;
