import express from "express";
import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";
import { config } from "./config/config.js";
import { handleAssistantRequest } from "./ai.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const PORT = config.app.port || 3000;
app.use(express.json());

app.get("/assistant", handleAssistantRequest);

const frontendPath = path.join(__dirname, "../client");
app.use(express.static(frontendPath));

app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
