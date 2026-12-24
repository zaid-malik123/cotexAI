import express from "express";
import dotenv from "dotenv"
import morgan from "morgan";
import proxy from "express-http-proxy";
import cors from "cors";
import cookieParser from "cookie-parser";
import { authMiddleware } from "./middleware/auth.middleware.js";
import { getUserProfile } from "./controller/user.controller.js";
import { setProxyHeaders } from "./utils/proxyHeader.js";

const app = express();
dotenv.config();
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(morgan("dev"))
app.use( "/api/auth", proxy( process.env.AUTH_SERVICE_URL ))

app.use( "/api/chat", authMiddleware, setProxyHeaders(process.env.CHAT_SERVICE_URL))

app.get("/api/me", authMiddleware, getUserProfile)

const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
    return res.status(200).json({
        message: "Gateway Service is working"
    })
})

app.listen(PORT, () => {
    console.log(`Gateway is running on ${PORT}`)
})