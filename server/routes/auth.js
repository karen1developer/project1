import express from "express";
import { register, login, me, verifyEmailCode, changeUserItems } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/verify-email", verifyEmailCode);
router.post("/login", login);
router.get("/me", me);
router.put("/changeUserItems", changeUserItems);

export default router;
