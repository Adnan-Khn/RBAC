import dotenv from "dotenv";
dotenv.config();

export const config = {
  PORT: process.env.PORT,
  MONGODB_URI : process.env.MONGODB_URI,
  ACCESS_TOKEN_SECRET : process.env.ACCESS_SECRET,
  REFRESH_TOKEN_SECRET : process.env.REFRESH_SECRET,
  FRONTEND_URL : process.env.FRONTEND_URL,
  NODE_ENV : process.env.NODE_ENV
};
