import { getAuth } from "firebase-admin/auth";
import User from "../models/user.model.js";
import app from "../config/firebase.js";
import redis from "../../../shared/redis/redis.js";

export const login = async (req, res) => {
  try {
    const { token } = req.body;

    const decoded = await getAuth(app).verifyIdToken(token);

    let user = await User.findOne({ firebaseId: decoded.uid });

    if (!user) {
      user = new User({
        name: decoded.name,
        email: decoded.email,
        avatar: decoded.picture,
        firebaseId: decoded.uid,
      });

      await user.save();
    }

    const sessionId = crypto.randomUUID();

    await redis.set(`sessionId:${sessionId}`, JSON.stringify({
      userId: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
     }), "EX", 60 * 60 * 24 * 7); // 7 days expiration

    res.cookie("session", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    });

    return res.status(200).json({ message: "Login successful", user });
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const logout = async ( req, res ) => {
  try {
    const sessionId = req.cookies.session;

    if (sessionId) {
      await redis.del(`sessionId:${sessionId}`);
      res.clearCookie("session");
    }

    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    console.error("Error during logout:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}