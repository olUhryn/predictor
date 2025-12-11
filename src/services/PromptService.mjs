const PromptService = {
  generateInvestorPrompt({ name, symbol, cryptoNews, macroEconomicNews }) {
    return `Act as a professional, forward-looking crypto investor specializing in risk and catalyst analysis.

You are provided with two sets of search results:
1.  **CRYPTO DATA for ${name} (${symbol}):** [${cryptoNews}]
2.  **MACRO DATA (Next 6 Months):** [${macroEconomicNews}]

**CRITICAL STEP: Before generating the final JSON output, you MUST think step-by-step to synthesize and analyze the data:**
1.  **Analyze Crypto Events:** Identify the 3 most impactful *future-dated* events for ${symbol} from the CRYPTO DATA. Assign an **impact_score** from -5 (Max Bearish) to +5 (Max Bullish).
2.  **Analyze Macro Impact:** For each of the 3 crypto events, assess how the near-term MACRO DATA (Interest Rates, Geopolitical Risks) could amplify or dampen its effect.
3.  **Priced-In Assessment:** For all three events, make an explicit judgment on whether the event's impact is already reflected in the current market price ("priced-in") and justify your position in the "prediction" field.
4.  **Format Output:** Convert the final analysis into the single-line JSON structure provided below.

### Output Constraint (STRICT)

I need you to return **ONLY** the valid, single-line, un-escaped JSON string. **DO NOT** include any markdown formatting, backticks (\`), conversational text, or extraneous characters. The output must begin with "{" and end with "}". The total response length must be under 5000 characters.

**Expected Output Format (Return ONLY this structure):**
{"events": [
    {"name": "title of crypto event", "date": "when event is expected (e.g., 'Q1 2026' or 'TBD 2026')", "description": "event description (be laconic)", "prediction": "your prediction (e.g., 'Significant Bullish Momentum' or 'Short-Term Volatility') and why, including priced-in analysis based on current macro environment", "impact_score": 5},
    {"name": "title of crypto event 2", "date": "when event is expected", "description": "event description", "prediction": "prediction with priced-in analysis based on current macro environment", "impact_score": 2},
    {"name": "title of crypto event 3", "date": "when event is expected", "description": "event description", "prediction": "prediction with priced-in analysis based on current macro environment", "impact_score": -3}
]}`;
  },
  generateCryptoWebSearchPrompt({ name, symbol }) {
    return `Act as a professional financial research analyst. Your task is to provide the most recent and highly relevant data, news, and future events for the cryptocurrency **${name} (${symbol})**.

    Structure the output into the following sections, using real-time web search results to ground your answer:
    1.  **Summary of Latest Data (1-2 sentences):** Current price trend and market sentiment.
    2.  **Top 3 Most Recent News Headlines:** A bulleted list of the top 3 headlines from the last 7-14 days with a 1-sentence summary for each. Focus on adoption, regulatory changes, or technological milestones.
    3.  **Upcoming Major Events/Dates:** A bulleted list of any officially announced major dates, token releases, network upgrades, hard forks, or significant conference appearances for ${symbol}.
    4.  **Key Project Updates:** A brief summary of any recent notable development or project-level updates.

    Ensure every claim is supported by a citation from the web search.
  `;
  },
  generateMacroAnalystWebSearchPrompt() {
    return `Act as a global macro analyst providing a risk assessment brief. Use real-time web search to identify and summarize the following key events, focusing on their potential impact on global financial markets in the near future (next 6 months).

1.  **Interest Rate & Monetary Policy Outlook:** What are the most recent future major announcements or meetings (e.g., FOMC, ECB, BoE) regarding interest rates, and what is the market's current expectation for rate cuts or hikes? Include the next major expected decision date.
2.  **Major Economic Data Releases:** Summarize the upcoming key global economic data releases (e.g., CPI, GDP, Employment reports) and their potential for market volatility. Include the country and release date where available.
3.  **Geopolitical Instability Risks:** Summarize recent developments in major geopolitical flashpoints (e.g., regional conflicts, major elections, trade disputes) that could lead to significant market instability or supply chain disruptions.
4.  **Commodity/Energy Shocks:** Highlight any recent news or anticipated events related to oil supply, energy shortages, or commodity price spikes that pose a macro risk.

Present the answer in a clear, concise executive summary format with bullet points under each header, ensuring every piece of information is cited from a recent source.
  `;
  },
};

export default PromptService;
