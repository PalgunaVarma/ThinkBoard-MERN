import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/database.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;



// middleware
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"]
}))
app.use(express.json());
app.use(rateLimiter);

app.use("/api/notes", notesRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("server is running on port ",PORT);
    });
});







// mongodb+srv:22oo1cs121srikanth:DSrXzkSkryG8b5QD@cluster0.ggtoohp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

// mongodb password: DSrXzkSkryG8b5QD