

export const createConversation = async (req, res) => {

    try {

        const userId = req.headers["x-userid"];

        console.log("User ID from headers:", userId);

        
    } catch (error) {
        console.error("Error creating conversation:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}