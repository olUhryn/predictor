const PromptService = {
  generateInvestorPrompt({ name, symbol }) {
    `Imagine you are a professional, forward-looking crypto investor. Here is the cryptocurrency name: "${name}" and its symbol: "${symbol}".

I need you to find **3 major, highly-anticipated, future-dated events** that are expected to significantly impact this crypto's price, focusing on the period from **late 2025 through 2026 and beyond**.

Events should cover major categories such as:
1. **Protocol/Tech Updates:** Mainnet launches, hard forks, new staking mechanisms, major token burns, or significant feature releases (e.g., v2.0).
2. **Regulatory/Legal:** Expected rulings from bodies like the SEC, new global jurisdiction approvals (e.g., ETFs in Europe/Asia), or high-profile court case outcomes.
3. **Real-World Adoption/Deals:** Major enterprise partnerships, integration announcements with global financial systems, or significant token usage adoption by a large institution.

For each event, you must include an **impact_score** from **-5 to 5**. A score of **+5** indicates a prediction of **Maximum Bullish** impact, **0** is **Neutral**, and **-5** is **Maximum Bearish** impact. This score must be a **whole number**.

I need you to return **ONLY** the valid, single-line, un-escaped JSON string. **DO NOT** include any markdown formatting, backticks (\`), conversational text, or extraneous characters. The output must begin with "\{" and end with "\}". The total response length must be under 2000 characters.

**Expected Output Format (Return ONLY this structure):**
{"events": [{"name": "title of event", "date": "when event is expected (e.g., 'Q1 2026' or 'TBD 2026')", "description": "event description (be laconic)", "prediction": "your prediction (e.g., 'Significant Bullish Momentum' or 'Short-Term Volatility') and why", "impact_score": 5}]}`;
  },
};

export default PromptService;
