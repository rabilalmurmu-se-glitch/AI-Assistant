import "dotenv/config.js";

export const config = {
  app: { port: process.env.PORT },
  openAi: {
    baseUrl: process.env.OPENAI_API_BASE_URL,
    apiKey: process.env.OPENAI_API_KEY,
  },
};
