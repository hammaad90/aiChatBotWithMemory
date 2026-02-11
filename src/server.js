import express from "express";
import config from "./config/env.js";
import chatRoutes from "./routes/chat.route.js";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Server is running fine"
  });
});

app.use("/api", chatRoutes);

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});
