import express from "express"
import { loginUser, logoutUser, refreshUser, registerUser } from "../controllers/auth.controller.js"

const routes = express.Router()

routes.post("/register",registerUser)
routes.post("/login",loginUser)
routes.post("/refresh",refreshUser)
routes.post("/logout",logoutUser)

export default routes