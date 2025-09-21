require("dotenv").config();
const { Configuration, OpenAIApi } = require("openai");

const configuration = new Configuration({ apiKey: process.env.OPENAI_API_KEY });
const openai = new OpenAIApi(configuration);

async function categorizeTransaction(description) {
  const prompt = `Categorize this expense: "${description}". Choose one of: Food, Entertainment, Utilities, Transport, Other.`;
  const response = await openai.createCompletion({
    model: "text-davinci-003",
    prompt,
    max_tokens: 10
  });
  return response.data.choices[0].text.trim();
}

module.exports = { categorizeTransaction };
