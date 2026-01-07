import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config(".env");
const PORT = process.env.PORT || 5001;
const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.get("/", (req, res) => {
    res.status(200).json({ message: "Server is working" });
});
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));

