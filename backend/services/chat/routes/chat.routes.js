import express from 'express';
import { createConversation, getConversations, saveMessage, getMessages } from '../controllers/chat.controllers.js';

const router = express.Router();

router.get("/conversations", getConversations)

router.post("/create-conversation", createConversation)

router.put("/update-conversation-title", updateConversationTitle)

router.post("/save-message", saveMessage)

router.get("/messages/:conversationId", getMessages)

export default router;