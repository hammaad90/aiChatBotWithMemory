import OpenAI from "openai";
import config from "../config/env.js";

const openai = new OpenAI({
  apiKey: config.openaiApiKey
});

export async function getAIResponse(userMessage) {
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: "You are a helpful assistant." },
      { role: "user", content: userMessage }
    ]
  });

  return response.choices[0].message.content;
}
