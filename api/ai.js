import OpenAI from "openai";
import { config } from "./config/config.js";

export const handleAssistantRequest = async (req, res) => {
  try {
    const userMessage = req.query.msg;
    

    const aiResponse = await generateAIResponse(userMessage);
    res.status(200).json({ response: aiResponse });
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

const openai = new OpenAI({
  baseURL: config.openAi.baseUrl,
  apiKey: config.openAi.apiKey,
});
async function generateAIResponse(message) {
  const completion = await openai.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "user",
        content: message,
      },
    ],
  });

  return completion.choices[0].message;
}
