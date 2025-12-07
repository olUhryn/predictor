import Knex from "knex";
import axios from "axios";
import { GoogleGenAI } from "@google/genai";
import {
  SecretsManagerClient,
  GetSecretValueCommand,
} from "@aws-sdk/client-secrets-manager";

// 2. Initialize the Secrets Manager client globally
// This creates the client object once per cold start.
const secretsManagerClient = new SecretsManagerClient();

// 3. Define the ARN from the environment variable (set by your SAM template)
const { DB_SECRET_ARN, DB_PORT, DB_CLIENT } = process.env;

// 4. Create a cache variable for the credentials
let cachedCredentials = null;

async function getCredentials() {
  if (cachedCredentials) {
    return cachedCredentials;
  }

  // Define the command/request object
  const command = new GetSecretValueCommand({ SecretId: DB_SECRET_ARN });

  try {
    // Send the command using the initialized client
    const data = await secretsManagerClient.send(command);

    if ("SecretString" in data) {
      cachedCredentials = JSON.parse(data.SecretString);
      return cachedCredentials;
    }

    throw new Error("Secret did not contain a SecretString property.");
  } catch (error) {
    console.error("Error retrieving secret:", error);
    throw error;
  }
}

const credentials = await getCredentials();

const { AI_API_KEY, DB_HOST, DB_NAME, DB_USER_NAME, DB_PASSWORD, CMC_API_KEY } =
  credentials;

const ai = new GoogleGenAI({
  apiKey: AI_API_KEY,
});

const connection = {
  ssl: { rejectUnauthorized: false },
  host: DB_HOST,
  port: DB_PORT,
  user: DB_USER_NAME,
  database: DB_NAME,
  password: DB_PASSWORD,
};

const knex = Knex({
  client: DB_CLIENT,
  connection,
});

export const addCoin = async (event) => {
  try {
    const body = JSON.parse(event.body);
    const { name, symbol } = body;
    const [coinId] = await knex("coins")
      .insert({
        name,
        symbol,
      })
      .returning("coin_id");

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers":
          "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
        "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `All good, here is coin id: ${coinId}`,
        input: event,
      }),
    };
  } catch (e) {
    console.error(e);
    return {
      statusCode: 465,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers":
          "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
        "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `It fkd ${e}`,
        input: e,
      }),
    };
  }
};

export const getAllCoinList = async (event) => {
  console.log(credentials);
  console.log(process.env);
  try {
    const response = await axios.get(
      "https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest",
      {
        headers: {
          "X-CMC_PRO_API_KEY": CMC_API_KEY,
        },
      }
    );

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers":
          "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
        "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        coins: response.data.data,
      }),
    };
  } catch (e) {
    console.error(e);
    return {
      statusCode: 465,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers":
          "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
        "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `${e}`,
        input: e,
      }),
    };
  }
};
export const getPrediction = async (event) => {
  try {
    const body = JSON.parse(event.body);
    const { name, symbol } = body;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Imagine you are a professional, forward-looking crypto investor. Here is the cryptocurrency name: "${name}" and its symbol: "${symbol}".

I need you to find **3 major, highly-anticipated, future-dated events** that are expected to significantly impact this crypto's price, focusing on the period from **late 2025 through 2026 and beyond**.

Events should cover major categories such as:
1. **Protocol/Tech Updates:** Mainnet launches, hard forks, new staking mechanisms, major token burns, or significant feature releases (e.g., v2.0).
2. **Regulatory/Legal:** Expected rulings from bodies like the SEC, new global jurisdiction approvals (e.g., ETFs in Europe/Asia), or high-profile court case outcomes.
3. **Real-World Adoption/Deals:** Major enterprise partnerships, integration announcements with global financial systems, or significant token usage adoption by a large institution.

For each event, you must include an **impact_score** from **-5 to 5**. A score of **+5** indicates a prediction of **Maximum Bullish** impact, **0** is **Neutral**, and **-5** is **Maximum Bearish** impact. This score must be a **whole number**.

I need you to return **ONLY** the valid, single-line, un-escaped JSON string. **DO NOT** include any markdown formatting, backticks (\`), conversational text, or extraneous characters. The output must begin with "\{" and end with "\}". The total response length must be under 2000 characters.

**Expected Output Format (Return ONLY this structure):**
{"events": [{"name": "title of event", "date": "when event is expected (e.g., 'Q1 2026' or 'TBD 2026')", "description": "event description (be laconic)", "prediction": "your prediction (e.g., 'Significant Bullish Momentum' or 'Short-Term Volatility') and why", "impact_score": 5}]}`,
    });

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers":
          "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
        "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prediction: response,
      }),
    };
  } catch (e) {
    console.error(e);
    return {
      statusCode: 465,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers":
          "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
        "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `${e}`,
        input: e,
      }),
    };
  }
};
