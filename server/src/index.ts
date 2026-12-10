
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 5000;

// Security middleware
app.use(helmet());

// Allow requests from our Next.js frontend
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
  })
);

// Parse incoming JSON requests
app.use(express.json());

// Basic API route
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Task API is running successfully.",
    timestamp: new Date().toISOString(),
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Task API running at http://localhost:${PORT}`);
});
