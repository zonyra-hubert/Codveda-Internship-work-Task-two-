import express from "express";
import { login, register } from "../Controllers/authController";

const router = express.Router();

// POST /api/auth/login
router.post("/login", login);
router.post("/register", register);

export default router;
