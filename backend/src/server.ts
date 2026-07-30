import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { aiRouter } from "./routes/ai";
import { bulletsRouter } from "./routes/bullets";
import { coverLetterRouter } from "./routes/coverLetter";
import { summaryRouter } from "./routes/summary";
import { skillsRouter } from "./routes/skills";
import { grammarRouter } from "./routes/grammar";
import { linkedinRouter } from "./routes/linkedin";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/ai", aiRouter);
app.use("/api/bullets", bulletsRouter);
app.use("/api/cover-letter", coverLetterRouter);
app.use("/api/summary", summaryRouter);
app.use("/api/skills", skillsRouter);
app.use("/api/grammar", grammarRouter);
app.use("/api/linkedin", linkedinRouter);

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Forge Backend Server running on http://localhost:${PORT}`);
});
