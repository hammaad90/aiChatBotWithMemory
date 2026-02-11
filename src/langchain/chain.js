import { ConversationChain } from "langchain/chains";
import { ChatPromptTemplate } from "langchain/prompts";
import llm from "./llm.js";
import userMemory from "./memory.js";

// Prompt only has {input}
const basePrompt = ChatPromptTemplate.fromTemplate(`
You are a friendly assistant. ALWAYS use the user's name in your responses if known.

{input}
`);

const chain = new ConversationChain({
  llm: llm,
  memory: null,  // manual memory
  prompt: basePrompt,
  inputKey: "input",
  outputKey: "response",
});

// Wrapped chain to handle name retention
const wrappedChain = {
  call: async ({ input }) => {
    // Capture name from user message
    const nameMatch = input.match(/my name is (\w+)/i);
    if (nameMatch) {
      await userMemory.saveName(nameMatch[1]);
    }

    const name = await userMemory.getName() || "there";

    // Inject name directly into input string
    const finalInput = `User Name: ${name}\nUser: ${input}`;

    // Call chain with only 1 key: { input }
    const response = await chain.call({ input: finalInput });

    return response;
  },
};

export default wrappedChain;
