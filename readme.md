User
 ↓
POST /chat (message)
 ↓
Node.js Backend
 ↓
LangChain Memory (previous messages)
 ↓
LLM (OpenAI / Bedrock)
 ↓
AI Response
 ↓
Memory Updated
 ↓
Response sent back to user



Full Architecture Daigram

Client
  |
  | POST /api/chat
  |
Express Route
  |
  |--> LangChain ConversationChain
            |
            |--> BufferMemory (history)
            |
            |--> ChatOpenAI (LLM)
            |
            |<-- AI Response
  |
  |<-- JSON Response



End to End Flow :
User
  |
  | POST /chat { message: "My name is Rahul" }
  v
Express Route (chat.route.js)
  |
  |--> wrappedChain.call({input})
        |
        |---> Extracts name via regex → saves to UserMemory
        |
        |---> Retrieves stored name from UserMemory
        |
        |---> Combines name + message → finalInput
        |
        |---> ConversationChain.call({ input: finalInput })
                |
                |---> LLM (ChatOpenAI / Bedrock)
                |        Generates response using prompt + input
                |
        |<--- Response from LLM
  |
  v
Express Route sends { reply: response } back to User
