import express from "express"
import { deleteUsers, getAllUsers, getProfile } from "../controllers/user.controller.js"
import { authenticate, authorize } from "../middlewares/auth.middleware.js"

const routes = express.Router()

routes.get("/",authenticate,authorize("admin"),getAllUsers)
routes.get("/me",authenticate,getProfile)

routes.delete("/:id",authenticate,authorize("admin"),deleteUsers)

export default routes