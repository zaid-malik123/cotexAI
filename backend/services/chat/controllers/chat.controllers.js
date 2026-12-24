import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";

export const createConversation = async (req, res) => {

    try {

        const userId = req.headers["x-userid"];

        console.log("User ID from headers:", userId);

        const conversation = new Conversation({ userId });

        await conversation.save();

        res.status(201).json(conversation);
    } catch (error) {
        console.error("Error creating conversation:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const getConversations = async (req, res) => {

    try {

        const userId = req.headers["x-userid"];

        console.log("User ID from headers:", userId);

        const conversations = await Conversation.find({ userId }).sort({ createdAt: -1 });

        res.status(200).json(conversations);
    } catch (error) {
        console.error("Error fetching conversations:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const updateConversationTitle = async (req, res) => {

    try {

        const { conversationId, title } = req.body;

        const conversation = await Conversation.findById(conversationId);

        if (!conversation) {
            return res.status(404).json({ message: "Conversation not found" });
        }

        conversation.title = title;
        await conversation.save();

        res.status(200).json(conversation);
    } catch (error) {
        console.error("Error updating conversation title:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const saveMessage = async (req, res) => {

    try {

        const { conversationId, role, message } = req.body;

        const conversation = await Conversation.findById(conversationId);

        if (!conversation) {
            return res.status(404).json({ message: "Conversation not found" });
        }

        const newMessage = new Message({
            conversationId,
            role,
            message
        });

        await newMessage.save();

        res.status(201).json(newMessage);
    } catch (error) {
        console.error("Error saving message:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const getMessages = async (req, res) => {

    try {

        const { conversationId } = req.params;

        const messages = await Message.find({ conversationId }).sort({ createdAt: 1 });

        res.status(200).json(messages);
    } catch (error) {
        console.error("Error fetching messages:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}