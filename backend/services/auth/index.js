import express from "express";
import dotenv from "dotenv"
import morgan from "morgan";
import connectDb from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";

const app = express();
dotenv.config();


app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(morgan("dev"))

app.use("/", authRoutes);

const PORT = process.env.PORT || 8001;

app.get("/", (req, res) => {
    return res.status(200).json({
        message: "Auth Service is working"
    })
})

app.listen(PORT, async () => {
    console.log(`Auth is running on ${PORT}`)
    await connectDb();
})