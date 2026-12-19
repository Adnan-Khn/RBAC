
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import AuthRoutes from "../routes/auth.route.js";
import UserRoutes from "../routes/user.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import { config } from "../config/config.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cookieParser());
app.use(express.json());

// CORS for local development
if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: config.FRONTEND_URL,
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
      allowedHeaders: ["Content-Type", "Authorization"],
    })
  );
}

// Request logging
app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});

// API routes FIRST
app.use("/api/auth", AuthRoutes);
app.use("/api/users", UserRoutes);

// React production build
const clientDistPath = path.resolve(
  __dirname,
  "../../../client/dist"
);

app.use(express.static(clientDistPath));

// React Router fallback
app.get("/{*splat}", (req, res, next) => {
  if (req.path.startsWith("/api")) {
    return next();
  }

  res.sendFile(path.join(clientDistPath, "index.html"), (err) => {
    if (err) next(err);
  });
});

export default app;
