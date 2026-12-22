import dotenv from "dotenv";
dotenv.config(); // load .env before anything else reads process.env

import express from "express";
import cors from "cors";

import connectDB from "./db.js";
import studentRoutes from "./routes/studentRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000; // frontend expects 5000

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || true }));
app.use(express.json());

// Test route
app.get("/", (_req, res) => {
    res.json({ message: "Student Management System API is running" });
});

// Student routes
app.use("/api/students", studentRoutes);

// 404 route
app.use((_req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// Malformed JSON and other unexpected errors
app.use((err, _req, res, _next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Invalid JSON in request body." });
    }
    console.error(err);
    res.status(500).json({ message: "Server error. Please try again." });
});

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Backend server running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Server error:", error.message);
        process.exit(1);
    }
};

startServer();
