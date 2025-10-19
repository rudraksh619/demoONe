import { Router } from "express";
import { handleSignup, handleSingnin } from "../controller/authcontoller.js";

const authRouter = Router();

authRouter.post("/signup" , handleSignup)

authRouter.post("/signin", handleSingnin)

export default authRouter