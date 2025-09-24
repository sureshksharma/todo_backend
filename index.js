import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todos.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: "*", allowedHeaders: "*", allowedMethods: "*" }));

// Middleware
app.use(express.json());

// Routes
app.use("/api", todoRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
