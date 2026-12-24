import express from 'express';
import { createConversation } from '../controllers/chat.controllers.js';

const router = express.Router();

router.get("/chat", createConversation)

export default router;