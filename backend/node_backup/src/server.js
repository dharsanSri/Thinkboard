import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config({ path: "./src/.env" });

const app = express();
const PORT = process.env.PORT || 5001;
connectDB();
app.use(express.json());
app.use("/api/notes",notesRoutes);

app.listen(PORT,()=>{
    console.log("Server statrted on PORT:",PORT);

});