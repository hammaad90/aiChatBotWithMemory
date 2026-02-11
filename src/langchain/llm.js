import { ChatOpenAI } from "@langchain/openai";
import config from "../config/env.js";

const llm = new ChatOpenAI({
  apiKey: config.openaiApiKey,
  model: "gpt-3.5-turbo",
  temperature: 0.7
});

export default llm;
