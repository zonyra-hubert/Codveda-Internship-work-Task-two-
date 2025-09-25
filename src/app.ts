import express, { Request, Response } from "express";
import cors from "cors";
const app = express();
require("dotenv").config();
import connectDB from "../dbConfig";
import authRoute from "./Routes/authRoute";
import contactRoutes from "./Routes/contactRoutes";

// Connect to MongoDB
connectDB();
const PORT = process.env.PORT || 5000;

// Enable CORS for all routes
app.use(
  cors({
    origin: "*", // Allow all origins for development
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

app.use("/api/contacts", contactRoutes);
app.use("/api/auth", authRoute);

app.get("/", (req: Request, res: Response) => {
  return res.json({ message: "Hello, World!" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
