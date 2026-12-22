import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

const FIELDS = ["id", "name", "email", "branch", "semester", "mobile"];

// Only accept known fields from the request body
function pickFields(body = {}) {
    const data = {};
    for (const key of FIELDS) {
        if (body[key] !== undefined) data[key] = body[key];
    }
    return data;
}

// Convert Mongoose / MongoDB errors into a clean message + status code
function handleError(res, error) {
    if (error.name === "ValidationError") {
        const message = Object.values(error.errors).map((e) => e.message).join(" ");
        return res.status(400).json({ message });
    }
    if (error.code === 11000) {
        const field = Object.keys(error.keyPattern || {})[0];
        const label = field === "id" ? "Student ID" : field === "email" ? "Email" : "Value";
        return res.status(409).json({ message: `${label} already exists.` });
    }
    if (error.name === "CastError") {
        return res.status(400).json({ message: "Invalid value provided." });
    }
    console.error(error);
    return res.status(500).json({ message: "Server error. Please try again." });
}

function parseId(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        res.status(400).json({ message: "Student ID must be a number." });
        return null;
    }
    return id;
}

// GET all students
router.get("/", async (_req, res) => {
    try {
        const students = await Student.find().sort({ id: 1 });
        res.json(students);
    } catch (error) {
        handleError(res, error);
    }
});

// GET one student
router.get("/:id", async (req, res) => {
    const id = parseId(req, res);
    if (id === null) return;
    try {
        const student = await Student.findOne({ id });
        if (!student) return res.status(404).json({ message: "Student not found." });
        res.json(student);
    } catch (error) {
        handleError(res, error);
    }
});

// POST add student
router.post("/", async (req, res) => {
    try {
        const student = await Student.create(pickFields(req.body));
        res.status(201).json({ message: "Student added successfully", student });
    } catch (error) {
        handleError(res, error);
    }
});

// PUT update student
router.put("/:id", async (req, res) => {
    const id = parseId(req, res);
    if (id === null) return;
    try {
        const student = await Student.findOneAndUpdate({ id }, pickFields(req.body), {
            new: true,
            runValidators: true
        });
        if (!student) return res.status(404).json({ message: "Student not found." });
        res.json({ message: "Student updated successfully", student });
    } catch (error) {
        handleError(res, error);
    }
});

// DELETE student
router.delete("/:id", async (req, res) => {
    const id = parseId(req, res);
    if (id === null) return;
    try {
        const student = await Student.findOneAndDelete({ id });
        if (!student) return res.status(404).json({ message: "Student not found." });
        res.json({ message: "Student deleted successfully" });
    } catch (error) {
        handleError(res, error);
    }
});

export default router;
