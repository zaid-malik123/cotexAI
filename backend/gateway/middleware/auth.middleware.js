import redis from "../../shared/redis/redis.js";

export const authMiddleware = async (req, res, next) => {

    try {

        const sessionId = req.cookies.session;

        if (!sessionId) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        const sessionData = await redis.get(`sessionId:${sessionId}`);

        if (!sessionData) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        req.user = JSON.parse(sessionData);

        next();
        
    } catch (error) {
        return res.status(500).json({ error: "Internal Server Error" });
    }
}