import express from "express";
import AuthRoutes from "../routes/auth.route.js";
import UserRoutes from "../routes/user.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import { config } from "../config/config.js";

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(
  cors({
    origin: config.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});

app.use("/api/auth", AuthRoutes);
app.use("/api/users", UserRoutes);

export default app;
