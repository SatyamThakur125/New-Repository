import express from "express";

const router = express.Router();

import protect from "../middleware/authMiddleware.js";

import {
  chatWithAI,
  getChatHistory,
} from "../controllers/chatController.js";

router.post("/", protect, chatWithAI);

router.get("/history", protect, getChatHistory);

export default router;