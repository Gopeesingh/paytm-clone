import 'dotenv/config';
import express from "express";
import mongoose from 'mongoose';
const cors = require("cors")
import { userRouter } from './routes/user.js';
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello World!");
})

app.use("/user/v1", userRouter);

async function main(){
    await mongoose.connect(process.env.MONGOOSE_URL || '');
    app.listen(3000, () => {
    console.log("Server is running on port 3000");
})
}

main();