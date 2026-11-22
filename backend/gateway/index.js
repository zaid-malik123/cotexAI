import express from "express";
import dotenv from "dotenv"
import morgan from "morgan";
import proxy from "express-http-proxy";

const app = express();
dotenv.config();


app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(morgan("dev"))
app.use( "/auth", proxy( process.env.AUTH_SERVICE_URL ))

const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
    return res.status(200).json({
        message: "Gateway Service is working"
    })
})

app.listen(PORT, () => {
    console.log(`Gateway is running on ${PORT}`)
})