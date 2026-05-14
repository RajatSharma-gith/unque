import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import connectDB from './config/database.js';
const app = express();
import router from './routes/authRoutes.js';

app.get("/", (req, res) => {
    res.send("hello is this server running");
})

connectDB();

app.use(express.json());
app.use("/api/auth", router);
app.listen(process.env.port || 8080, (req, res) => {
    console.log(`server is running on ${process.env.port || 8080}`);
})